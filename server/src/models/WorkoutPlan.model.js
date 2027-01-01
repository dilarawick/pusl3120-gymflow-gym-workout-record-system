/*
 * ============================================================================
 * MEMBER 04 – ENTITY 04: WORKOUT PLAN MONGOOSE MODEL
 * File: server/src/models/WorkoutPlan.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/workouts.js in the final GymFlow reference folder.
 * 2. Define exercise sub-schema: id (unique safe integer within plan), name
 *    (max 100), sets (1–100), reps (1–1000), rest (0–3600 seconds).
 * 3. Define Mongoose schema for WorkoutPlan:
 *    - name (max 100), category enum ('Strength', 'Cardio', 'Flexibility',
 *      'Weight Training', 'General Fitness'), difficulty enum ('Beginner',
 *      'Intermediate', 'Advanced'), duration (1–600 minutes), description
 *      (max 1000), assignedMember reference, createdByTrainer reference,
 *      exercises array (1–50 items), status enum ('Active', 'Inactive'),
 *      and timestamps.
 * 4. Export compiled WorkoutPlan Mongoose model.
 * ============================================================================
 */
