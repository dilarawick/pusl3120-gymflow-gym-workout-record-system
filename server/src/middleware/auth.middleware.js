/*
 * ============================================================================
 * MEMBER 01 – JWT / SESSION AUTHENTICATION MIDDLEWARE
 * File: server/src/middleware/auth.middleware.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/app.js in the final GymFlow reference folder.
 * 2. Extract Bearer token from Authorization header (or HTTP-only session
 *    cookie `gymflow_session`), verify signature/expiration (or session lookup).
 * 3. Attach decoded/active user identity and role to req.user and invoke next().
 * 4. Reject missing, malformed, or expired tokens with HTTP 401 Unauthorized.
 * 5. Add request hardening middleware: set Cache-Control: no-store, enforce
 *    application/json Content-Type on non-GET requests (HTTP 415 otherwise),
 *    and disable x-powered-by header.
 * ============================================================================
 */
