/*
 * ============================================================================
 * MEMBER 05 – ENTITY 05: WORKOUT SESSION / LOG MONGOOSE MODEL
 * File: server/src/models/WorkoutSession.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/workouts.js (workout_logs) in the final GymFlow reference
 *    folder.
 * 2. Define Mongoose schema for WorkoutSession:
 *    - member reference, trainer reference, optional workoutPlan reference
 *      (nullable so history survives plan edits/deletions or reassignments).
 *    - Snapshot fields copied from the plan: name, category, duration (minutes).
 *    - date (YYYY-MM-DD, unique per workoutPlan + date), done (array of ticked
 *      exercise IDs), total (total exercise count in plan).
 *    - statusOverride enum ('Completed', 'Pending', or null; when null, status
 *      is 'Completed' if done.length >= total, else null so client renders
 *      'Pending' today and 'Missed' afterwards).
 *    - Optional session notes and timestamps.
 * 3. Export compiled WorkoutSession Mongoose model.
 * ============================================================================
 */
