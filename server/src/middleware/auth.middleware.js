/*
 * ============================================================================
 * MEMBER 01 – JWT AUTHENTICATION MIDDLEWARE
 * File: server/src/middleware/auth.middleware.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Extract Bearer token from the Authorization HTTP request header.
 * 2. Verify token signature and expiration using jsonwebtoken and JWT_SECRET.
 * 3. Attach decoded user identity and role to req.user and invoke next().
 * 4. Reject missing, malformed, or expired tokens with HTTP 401 Unauthorized.
 * ============================================================================
 */
