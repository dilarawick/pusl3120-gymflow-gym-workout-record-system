/*
 * ============================================================================
 * MEMBER 01 – ENTITY 01: USER MONGOOSE MODEL
 * File: server/src/models/User.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/auth.js in the final GymFlow reference folder.
 * 2. Define Mongoose schema for User accounts:
 *    - name (required, trimmed, max 100 chars)
 *    - email (required, unique, normalized lowercase, max 254 chars)
 *    - phone (default '', max 30 chars)
 *    - passwordHash (required, salted hash — bcryptjs or scrypt)
 *    - role enum ('Admin', 'Trainer', 'Member')
 *    - status enum ('Active', 'Inactive', default 'Active')
 *    - timestamps (createdAt used as member joined date)
 * 3. Optional: define Session model/collection (tokenHash, userId, expiresAt)
 *    to support multi-device logout on password change and 1-day vs 30-day
 *    ("Remember me") sessions.
 * 4. Export compiled User Mongoose model.
 * ============================================================================
 */
