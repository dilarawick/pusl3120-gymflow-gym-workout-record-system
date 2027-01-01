/*
 * ============================================================================
 * MEMBER 06 – TRAINING SCHEDULE & ATTENDANCE MANAGEMENT CONTROLLER
 * File: server/src/controllers/schedule.controller.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/schedule.js and server/app.js (/api/attendance) in the
 *    final GymFlow reference folder.
 * 2. Implement Training Schedule CRUD (/api/schedule):
 *    - GET (Trainer/Member): return sessions ordered by date, time, showing
 *      only sessions where the member is still assigned to the booking trainer.
 *    - POST/PUT/DELETE (Trainer): validate assigned member (findMember),
 *      workout (<=100), YYYY-MM-DD date, HH:MM time, duration (1–600 min),
 *      and status ('Scheduled' | 'Cancelled'); verify trainer owns session.
 * 3. Implement Attendance handlers (/api/attendance):
 *    - GET (Member/Trainer/Admin): return { records: { [date]: { [email]:
 *      { checkIn, checkOut } } } } scoped by role (Member: own only; Trainer:
 *      assigned members only; Admin: all).
 *    - PUT (Trainer/Admin): validate date (not > tomorrow UTC buffer),
 *      checkIn HH:MM, optional checkOut >= checkIn, and canManage(member);
 *      upsert attendance with markedBy = req.user.id.
 *    - DELETE (Trainer/Admin): remove attendance record for date + member.
 * ============================================================================
 */
