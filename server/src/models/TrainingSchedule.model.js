/*
 * ============================================================================
 * MEMBER 06 – ENTITY 06: TRAINING SCHEDULE & ATTENDANCE MONGOOSE MODELS
 * File: server/src/models/TrainingSchedule.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/schedule.js (training_sessions) and server/auth.js
 *    (attendance) in the final GymFlow reference folder.
 * 2. Define Mongoose schema for TrainingSchedule:
 *    - member reference, trainer reference, workout name/reference (max 100),
 *      date (YYYY-MM-DD), time (HH:MM 24h), duration (integer 1–600 minutes),
 *      status enum ('Scheduled', 'Cancelled', 'Completed'), and timestamps.
 * 3. Define Mongoose schema for AttendanceRecord:
 *    - member/user reference, date (YYYY-MM-DD, compound unique index with
 *      member), checkIn (HH:MM), checkOut (HH:MM or ''), markedBy staff
 *      reference, and timestamps.
 * 4. Export compiled TrainingSchedule (and AttendanceRecord) Mongoose models.
 * ============================================================================
 */
