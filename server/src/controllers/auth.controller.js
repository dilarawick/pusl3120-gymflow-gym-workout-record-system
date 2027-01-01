/*
 * ============================================================================
 * MEMBER 01 – USER AUTHENTICATION & SECURITY CONTROLLER
 * File: server/src/controllers/auth.controller.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/app.js, server/auth.js, and server/users.js in the final
 *    GymFlow reference folder.
 * 2. Implement register handler (POST /api/auth/register):
 *    - Public sign-up always creates a 'Member' account.
 *    - Validate name (<=100), normalized lowercase email (<=254, regex),
 *      phone (<=30), and password length (8–128 chars).
 *    - Hash password, reject duplicate emails with HTTP 409, start session /
 *      issue token, and return public user ({ id, name, email, phone, role }).
 * 3. Implement login handler (POST /api/auth/login):
 *    - Validate email, password, role ('Member' | 'Trainer' | 'Admin'), and
 *      optional remember boolean (30-day vs 1-day session lifetime).
 *    - Enforce brute-force rate limiting (max 10 failed attempts per 15 minutes
 *      per IP+email, returning HTTP 429).
 *    - Verify password and role match (return HTTP 401 on mismatch).
 * 4. Implement getCurrentUser (GET /api/auth/me) and logout (POST /api/auth/logout).
 * 5. Implement changePassword handler (POST /api/auth/password):
 *    - Verify authenticated user, rate-limit attempts per user (max 10 / 15m),
 *      verify currentPassword, validate newPassword (8–128 chars), update hash,
 *      and revoke sessions on all other devices while keeping the current one.
 * 6. Implement admin user listing, role assignment, and account CRUD handlers.
 * ============================================================================
 */
