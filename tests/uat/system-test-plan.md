# GymFlow Manual System & Integration Test Plan

This test plan supports the **PUSL3120 Testing (20%)** rubric alongside our automated Jest, Vitest, Supertest, and Playwright suites.

| Test ID | Module / Owner | Test Case Description | Pre-conditions | Steps | Expected Outcome | Status |
|---|---|---|---|---|---|---|
| ST-01 | M01 Auth | Role-based login & JWT issuance | Seeded users exist | Submit valid email/password for Admin, Trainer, Member | Redirects to matching role portal; JWT stored | Pending |
| ST-02 | M02 Members | Admin CRUD & live member filtering | Logged in as Admin | Create, search, edit, and delete a member profile | MongoDB & UI table reflect changes accurately | Pending |
| ST-03 | M03 Trainers | Trainer specialization & member assignment | Logged in as Admin | Add trainer, edit specialization, assign member | Trainer appears in Member's "My Trainer" view | Pending |
| ST-04 | M04 Workouts | Multi-exercise workout plan creation | Logged in as Trainer | Create plan with 3 exercises (sets/reps/rest) | Assigned Member sees plan & interactive checklist | Pending |
| ST-05 | M05 Tracking | Workout session status transitions | Logged in as Trainer | Mark Pending session as Completed / Missed | Counts & Member Workout History update | Pending |
| ST-06 | M06 Schedule | Schedule session & day filter | Logged in as Trainer | Schedule session for Monday 08:00, filter by day | Sorted chronologically, filter isolates Monday | Pending |
| ST-07 | M07 Real-Time | Multi-client WebSocket notification sync | Two browser tabs open | Update member progress / post trainer feedback in Tab A | Tab B receives instant Socket.IO notification | Pending |
