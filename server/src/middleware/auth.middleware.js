// JWT login check and basic request hardening.
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.model.js';
import { sendError } from '../utils/apiResponse.js';

export const AUTH_COOKIE = 'gymflow_session';

export const cookieOptions = {
  httpOnly: true, 
  sameSite: 'strict',
  secure: process.env.COOKIE_SECURE === 'true', 
  path: '/'
};

export const signToken = (user, remember) =>
  jwt.sign({ sub: user.id, ver: user.tokenVersion }, env.jwtSecret, {
    expiresIn: remember ? '30d' : '1d'
  });

// The browser sends a cookie; tests and other clients may send a Bearer header
export const readToken = (req) => {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7);
  return (req.headers.cookie || '')
    .split(';')
    .map((part) => part.trim().split('='))
    .find(([name]) => name === AUTH_COOKIE)?.[1];
};

// Returns the signed-in user, or null if the token is missing, wrong or old
export async function findTokenUser(token) {
  if (!token) return null;
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    return null;
  }
  
  const user = await User.findById(payload.sub).select('+tokenVersion');
  return user && user.tokenVersion === payload.ver ? user : null;
}

export async function authenticate(req, res, next) {
  try {
    const user = await findTokenUser(readToken(req));
    if (!user) return sendError(res, 401, 'Please sign in again.');
    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

export function hardenRequests(req, res, next) {
  res.set('Cache-Control', 'no-store');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && !req.is('application/json')) {
    return sendError(res, 415, 'Requests must be JSON.');
  }
  req.body ??= {};
  return next();
}
