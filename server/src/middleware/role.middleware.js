/*
 * ============================================================================
 * MEMBER 01 – ROLE-BASED ACCESS CONTROL (RBAC) MIDDLEWARE
 * File: server/src/middleware/role.middleware.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Export authorizeRoles middleware accepting permitted roles (Admin,
 *    Trainer, Member).
 * 2. Verify req.user exists and matches one of the allowed roles.
 * 3. Return HTTP 403 Forbidden when role authorization fails; otherwise call
 *    next().
 * ============================================================================
 */
