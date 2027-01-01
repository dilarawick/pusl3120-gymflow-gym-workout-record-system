/*
 * ============================================================================
 * ADMIN MEMBERSHIP PLAN MANAGEMENT
 * File: client/src/pages/admin/MembershipManagement.jsx
 * Owner: Member 02 – Member & Membership Management
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to src/MembershipManagement.jsx in the final GymFlow reference folder.
 * 2. Load plans via useServerList('admin/plans', 'plans') and format duration
 *    from integer months (1, 3, 6, 12) to "1 Month" / "X Months".
 * 3. Render Total, Active, and Inactive plan summary cards and searchable
 *    Membership Plans table (Plan Name, LKR Price, Duration, Benefits, Status).
 * 4. Implement Add / Edit Membership Plan modal sending POST / PUT
 *    /api/admin/plans with { name, price, months, benefits, status }.
 * 5. Implement Delete confirmation (DELETE /api/admin/plans/:id) and surface
 *    server HTTP 409 error alerts when members are currently on the plan.
 * ============================================================================
 */
