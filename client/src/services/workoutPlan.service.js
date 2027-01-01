/*
 * ============================================================================
 * MEMBER 04 – WORKOUT PLAN MANAGEMENT API SERVICE
 * File: client/src/services/workoutPlan.service.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Implement retrieve workout plans request (GET /api/plans or /api/workout-plans),
 *    scoped by role (Member: active assigned plans; Trainer: assigned members;
 *    Admin: all plans).
 * 2. Implement retrieve single workout plan by ID.
 * 3. Implement create workout plan with exercises (name, sets, reps, rest),
 *    category (including Weight Training), difficulty, duration, memberEmail,
 *    description, and status (POST /api/plans).
 * 4. Implement update existing workout plan (PUT /api/plans/:id).
 * 5. Implement delete workout plan request (DELETE /api/plans/:id).
 * 6. Implement Member daily exercise completion toggle:
 *    PUT /api/plans/:id/progress with { date, exerciseId, done }.
 * ============================================================================
 */
