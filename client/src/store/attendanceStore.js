/*
 * ============================================================================
 * MEMBER 06 – SHARED ATTENDANCE STORE
 * File: client/src/store/attendanceStore.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to src/attendanceStore.js in the final GymFlow reference folder.
 * 2. Implement local-date helpers: toDateKey(date) (YYYY-MM-DD in local time),
 *    nowTime() (HH:MM), formatTime(time) (12-hour AM/PM), and getStatus(record)
 *    (Absent if no checkIn, Late if checkIn > '09:00', otherwise Present).
 * 3. Manage server-backed state ({ records, members, loaded, error }) using
 *    React useSyncExternalStore with a session counter so stale responses from
 *    a previous login are ignored.
 * 4. Export resetAttendance() to clear cached attendance state on sign-in/out.
 * 5. Export saveRecord(date, email, record) (PUT /api/attendance) and
 *    removeRecord(date, email) (DELETE /api/attendance), refreshing state after
 *    each mutation and alerting server error messages on failure.
 * 6. Export useAttendance({ withMembers = true }) hook that loads GET /api/attendance
 *    (and GET /api/members when withMembers is true) on mount, polls every 10s,
 *    and refreshes on window focus.
 * ============================================================================
 */
