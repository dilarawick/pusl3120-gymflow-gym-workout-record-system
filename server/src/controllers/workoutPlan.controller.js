/*
 * ============================================================================
 * MEMBER 04 – WORKOUT PLAN MANAGEMENT CONTROLLER
 * File: server/src/controllers/workoutPlan.controller.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/workouts.js in the final GymFlow reference folder.
 * 2. Implement GET /api/plans handler scoped by role:
 *    - Member: only their own Active plans.
 *    - Trainer: plans for their assigned members only.
 *    - Admin: all plans.
 * 3. Implement POST /api/plans & PUT /api/plans/:id (Trainer/Admin):
 *    - Validate member ownership (canManage), name (<=100), description (<=1000),
 *      category ('Strength', 'Cardio', 'Flexibility', 'Weight Training',
 *      'General Fitness'), difficulty, status, duration (1–600), and 1–50
 *      exercises with unique IDs, sets (1–100), reps (1–1000), rest (0–3600).
 *    - When reassigning a plan to a different member, detach existing
 *      workout_logs (plan_id = null) so member histories never mix.
 * 4. Implement DELETE /api/plans/:id (checking canManage for Trainers).
 * 5. Implement Member PUT /api/plans/:id/progress handler:
 *    - Accept { date, exerciseId, done }, verify date is within ±1 day of
 *      server today and exerciseId belongs to the active plan.
 *    - Upsert workout_logs with snapshot plan fields, updated done IDs array,
 *      and reset statusOverride = null (delete log if 0 exercises remain ticked).
 * ============================================================================
 */
