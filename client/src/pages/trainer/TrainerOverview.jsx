/*
 * ============================================================================
 * TRAINER OVERVIEW DASHBOARD PANEL
 * File: client/src/pages/trainer/TrainerOverview.jsx
 * Owner: Member 03 – Trainer Profile & Overview
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to the Dashboard overview section of src/TrainerDashboard.jsx in the
 *    final GymFlow reference folder.
 * 2. Compute Completed Sessions and Training Hours dynamically from booked
 *    sessions in GET /api/schedule where status === 'Scheduled' and
 *    (session start timestamp + duration minutes) <= now.
 * 3. Render welcome banner (using live profile.name from GET /api/profile),
 *    4 stat cards (Assigned Members, Active Workout Plans, Completed Sessions,
 *    Training Hours rounded to 1 decimal), Trainer Information card, and
 *    Getting Started card.
 * ============================================================================
 */
