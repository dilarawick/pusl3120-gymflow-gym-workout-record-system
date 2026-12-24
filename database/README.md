# GymFlow Database Layer (MongoDB + Mongoose)

Satisfies PUSL3120 Technical Requirement:
> *"Include CRUD functionality for 1 entity per group member (minimum group size is 5 students, maximum group size is 7 students)."*

## 7 Domain CRUD Entities

| # | Owner | Mongoose Model | Collection | Primary CRUD Endpoints |
|---|---|---|---|---|
| 1 | Member 01 | `User` | `users` | `/api/auth/register`, `/api/auth/login`, `/api/auth/users` |
| 2 | Member 02 | `MemberProfile` | `memberprofiles` | `/api/members` (`GET`, `POST`, `PUT`, `DELETE`) |
| 3 | Member 03 | `TrainerProfile` | `trainerprofiles` | `/api/trainers` (`GET`, `POST`, `PUT`, `DELETE`) |
| 4 | Member 04 | `WorkoutPlan` | `workoutplans` | `/api/workout-plans` (`GET`, `POST`, `PUT`, `DELETE`) |
| 5 | Member 05 | `WorkoutSession` | `workoutsessions` | `/api/workout-sessions` (`GET`, `POST`, `PUT`, `DELETE`) |
| 6 | Member 06 | `TrainingSchedule` | `trainingschedules` | `/api/schedules` (`GET`, `POST`, `PUT`, `DELETE`) |
| 7 | Member 07 | `ProgressRecord` | `progressrecords` | `/api/progress` (`GET`, `POST`, `PUT`, `DELETE`) + Socket.IO |
