//login, logout, password change and user account management.
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User, { ROLES, STATUSES } from '../models/User.model.js';
import BaseCrudService from '../services/BaseCrudService.js';
import {
  AUTH_COOKIE,
  cookieOptions,
  findTokenUser,
  readToken,
  signToken
} from '../middleware/auth.middleware.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

const DAY = 24 * 60 * 60 * 1000;
const MIN_PASSWORD = 8;
const MAX_PASSWORD = 128;
const MAX_FAILURES = 10;
const WINDOW = 15 * 60 * 1000;

class UserService extends BaseCrudService {
  findByEmail(email) {
    return this.model.findOne({ email }).select('+passwordHash +tokenVersion');
  }
}
export const userService = new UserService(User);

const failures = new Map(); 

const isBlocked = (key) => {
  const entry = failures.get(key);
  if (entry && entry.resetAt < Date.now()) failures.delete(key);
  return (failures.get(key)?.count ?? 0) >= MAX_FAILURES;
};

const recordFailure = (key) => {
  const entry = failures.get(key) ?? { count: 0, resetAt: Date.now() + WINDOW };
  failures.set(key, { ...entry, count: entry.count + 1 });
};

const text = (value) => (typeof value === 'string' ? value.trim() : '');
const normaliseEmail = (email) => text(email).toLowerCase();

export const passwordProblem = (password) => {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD) {
    return `Password must contain at least ${MIN_PASSWORD} characters.`;
  }
  // bcrypt ignores everything after 72 bytes, so longer passwords are refused
  if (password.length > MAX_PASSWORD || bcrypt.truncates(password)) {
    return 'Password is too long.';
  }
  return null;
};

export const hashPassword = (password) => bcrypt.hash(password, 12);

const startSession = (res, user, remember) => {
  res.cookie(AUTH_COOKIE, signToken(user, remember), {
    ...cookieOptions,
    // Without maxAge the cookie ends when the browser closes
    ...(remember && { maxAge: 30 * DAY })
  });
};

// Checks the account fields. With partial = true, only the fields sent are checked.
const readAccount = (body, partial = false) => {
  const account = {};
  if (!partial || body.name !== undefined) {
    account.name = text(body.name);
    if (!account.name || account.name.length > 100) return null;
  }
  if (!partial || body.email !== undefined) {
    account.email = normaliseEmail(body.email);
    if (account.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email)) {
      return null;
    }
  }
  if (!partial || body.role !== undefined) {
    if (!ROLES.includes(body.role)) return null;
    account.role = body.role;
  }
  if (body.phone !== undefined) {
    account.phone = text(body.phone);
    if (account.phone.length > 30) return null;
  }
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) return null;
    account.status = body.status;
  }
  return account;
};

const invalid = (res) => sendError(res, 400, 'Please check the details you entered.');
const duplicate = (res) => sendError(res, 409, 'An account with this email already exists.');
const missing = (res) => sendError(res, 404, 'This account no longer exists.');

export async function login(req, res) {
  const email = normaliseEmail(req.body.email);
  const { password, role, remember } = req.body;
  if (!email || typeof password !== 'string' || !password || !ROLES.includes(role)) {
    return sendError(res, 400, 'Please enter your email and password.');
  }

  const key = `${req.ip}|${email}`;
  if (isBlocked(key)) return sendError(res, 429, 'Too many attempts. Try again in 15 minutes.');
  recordFailure(key); // counted before the slow check, so parallel guesses are limited too

  const user = await userService.findByEmail(email);
  const valid = user && password.length <= MAX_PASSWORD
    && (await bcrypt.compare(password, user.passwordHash));
  if (!valid || user.role !== role) {
    return sendError(res, 401, 'Incorrect email, password or role.');
  }

  failures.delete(key);
  startSession(res, user, remember === true);
  return sendSuccess(res, 200, 'Signed in.', { user: user.toPublic() });
}

// Answers { user: null } when signed out, so the app can show the login page
export async function getCurrentUser(req, res) {
  const user = await findTokenUser(readToken(req));
  return sendSuccess(res, 200, 'Current user.', { user: user ? user.toPublic() : null });
}

export function logout(req, res) {
  res.clearCookie(AUTH_COOKIE, cookieOptions);
  return sendSuccess(res, 200, 'Signed out.');
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  const problem = passwordProblem(newPassword);
  if (problem) return sendError(res, 400, problem);
  if (newPassword === currentPassword) {
    return sendError(res, 400, 'Choose a password different from the current one.');
  }

  const key = `password|${req.user.id}`;
  if (isBlocked(key)) return sendError(res, 429, 'Too many attempts. Try again in 15 minutes.');
  recordFailure(key);

  const user = await userService.findByEmail(req.user.email);
  if (typeof currentPassword !== 'string' || currentPassword.length > MAX_PASSWORD
    || !(await bcrypt.compare(currentPassword, user.passwordHash))) {
    return sendError(res, 400, 'Current password is incorrect.');
  }

  failures.delete(key);
  user.passwordHash = await hashPassword(newPassword);
  user.tokenVersion += 1; 
  await user.save();

  // Keep this device signed in, with the same session length as before
  const old = JSON.parse(Buffer.from(readToken(req).split('.')[1], 'base64url').toString());
  startSession(res, user, old.exp - old.iat > DAY / 1000);
  return sendSuccess(res, 200, 'Password updated.');
}

export async function listUsers(req, res) {
  const filter = ROLES.includes(req.query.role) ? { role: req.query.role } : {};
  const users = await userService.findAll(filter);
  return sendSuccess(res, 200, 'Users.', { users: users.map((user) => user.toPublic()) });
}

export async function createUser(req, res) {
  const account = readAccount(req.body);
  if (!account) return invalid(res);
  const problem = passwordProblem(req.body.password);
  if (problem) return sendError(res, 400, problem);
  if (await userService.findByEmail(account.email)) return duplicate(res);

  const user = await userService.create({
    ...account,
    passwordHash: await hashPassword(req.body.password)
  });
  return sendSuccess(res, 201, 'Account created.', { user: user.toPublic() });
}

export async function updateUser(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return missing(res);
  const changes = readAccount(req.body, true);
  if (!changes) return invalid(res);
  // Stops an admin from locking everyone out of the admin portal
  if (id === req.user.id && changes.role && changes.role !== 'Admin') {
    return sendError(res, 400, 'You cannot change your own role.');
  }
  if (changes.email) {
    const other = await userService.findByEmail(changes.email);
    if (other && other.id !== id) return duplicate(res);
  }
  const user = await userService.updateById(id, changes);
  if (!user) return missing(res);
  return sendSuccess(res, 200, 'Account updated.', { user: user.toPublic() });
}

export async function deleteUser(req, res) {
  const { id } = req.params;
  if (id === req.user.id) return sendError(res, 400, 'You cannot delete your own account.');
  if (!mongoose.isValidObjectId(id) || !(await userService.deleteById(id))) return missing(res);
  return sendSuccess(res, 200, 'Account deleted.');
}
