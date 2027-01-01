/*
 * ============================================================================
 * MEMBER 07 – ENTITY 07: PROGRESS RECORD, WEIGHT LOG & NOTIFICATION MODELS
 * File: server/src/models/ProgressRecord.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/progress.js (member_goals, weight_log) in the final
 *    GymFlow reference folder.
 * 2. Define Mongoose schema for ProgressRecord (member_goals):
 *    - member reference (unique), goal enum ('', 'Build Muscle',
 *      'Weight Management', 'Improve Fitness', 'Flexibility'),
 *      currentWeight (number 20–400 kg or null), targetWeight (number 20–400 kg
 *      or null), trainerFeedback, achievements array, and timestamps.
 * 3. Define WeightLog schema (one entry per member + date YYYY-MM-DD storing
 *    daily weight for historical charting).
 * 4. Define Notification schema: recipient role/user, notification type, title,
 *    message, read boolean, and timestamps.
 * 5. Export compiled ProgressRecord, WeightLog, and Notification Mongoose models.
 * ============================================================================
 */
