/*
 * ============================================================================
 * MEMBER 06 – SHARED ATTENDANCE CALENDAR & HISTORY COMPONENTS
 * File: client/src/components/AttendanceCalendar.jsx
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to src/AttendanceCalendar.jsx in the final GymFlow reference folder
 *    (styles are in ../styles/TrainerAttendance.css).
 * 2. Export AttendanceCalendar({ records, email, selected, onSelect }):
 *    - Render monthly calendar grid with Previous / Next month navigation.
 *    - Disable future dates (dateKey > today).
 *    - Highlight Present (.present), Late (.late), and selected (.selected)
 *      days, plus the legend ("Present", "Late (after 9:00 AM)").
 * 3. Export AttendanceHistory({ records, email, emptyText }):
 *    - Filter and sort the member's attendance dates in reverse chronological
 *      order.
 *    - Render Date, Check in (12h formatted), Check out (12h formatted), and
 *      Status columns, or emptyText when no records exist.
 * ============================================================================
 */
