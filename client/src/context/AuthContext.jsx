/*
 * ============================================================================
 * MEMBER 01 – USER AUTHENTICATION & SECURITY
 * File: client/src/context/AuthContext.jsx
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to src/App.jsx in the final GymFlow reference folder for session
 *    lifecycle management.
 * 2. Manage authenticated user state, checkingSession state, and auth session
 *    (JWT / HTTP-only session cookie).
 * 3. Implement signIn handler supporting the "Remember me" flag (persisting
 *    session for 30 days vs 1 day and disabling/enabling idle tracking).
 * 4. Implement 15-minute inactivity auto-logout when "Remember me" is unchecked:
 *    - Track gymflow_last_active timestamp in localStorage across pointerdown,
 *      pointermove, keydown, wheel, touchstart, and visibilitychange events.
 *    - Auto-logout after 15 minutes of inactivity, call resetAttendance(), and
 *      surface the idle-logout message.
 * 5. Synchronize login/logout across browser tabs by re-checking getCurrentUser()
 *    on window focus, visibilitychange, and localStorage storage events.
 * 6. Implement signOut handler that calls logout API, clears activity tracking,
 *    resets attendance store, and clears user state.
 * 7. Provide user, checkingSession, signIn, and signOut via AuthContext.Provider.
 * ============================================================================
 */
