# GymFlow – 7-Member Work Distribution & File Ownership

Each group member owns **1 dedicated Mongoose CRUD entity**, isolated backend routes/controllers, and dedicated frontend pages/services to prevent Git merge conflicts.

| Member | Module | CRUD Entity (`server/src/models/`) | Backend Files (`server/src/`) | Frontend Files (`client/src/`) |
|---|---|---|---|---|
| **Member 01** | User Authentication & Security | `User.model.js` | `controllers/auth.controller.js`, `routes/auth.routes.js`, `middleware/auth.middleware.js`, `middleware/role.middleware.js`, `domain/AccountHierarchy.js` | `pages/auth/LoginPage.jsx`, `pages/auth/RegisterPage.jsx`, `context/AuthContext.jsx`, `services/auth.service.js` |
| **Member 02** | Member Management | `MemberProfile.model.js` | `controllers/member.controller.js`, `routes/member.routes.js` | `pages/admin/MemberManagement.jsx`, `pages/trainer/TrainerMembers.jsx`, `services/member.service.js` |
| **Member 03** | Trainer Management | `TrainerProfile.model.js` | `controllers/trainer.controller.js`, `routes/trainer.routes.js` | `pages/admin/TrainerManagement.jsx`, `pages/member/MyTrainer.jsx`, `pages/trainer/TrainerSettings.jsx`, `services/trainer.service.js` |
| **Member 04** | Workout Plan Management | `WorkoutPlan.model.js` | `controllers/workoutPlan.controller.js`, `routes/workoutPlan.routes.js` | `pages/trainer/TrainerWorkoutPlans.jsx`, `pages/member/MemberWorkoutPlans.jsx`, `pages/admin/WorkoutManagement.jsx`, `services/workoutPlan.service.js` |
| **Member 05** | Workout Tracking Management | `WorkoutSession.model.js` | `controllers/workoutSession.controller.js`, `routes/workoutSession.routes.js` | `pages/trainer/TrainerWorkoutTracking.jsx`, `pages/member/CompletedWorkouts.jsx`, `pages/member/WorkoutHistory.jsx`, `services/workoutSession.service.js` |
| **Member 06** | Training Schedule Management | `TrainingSchedule.model.js` | `controllers/schedule.controller.js`, `routes/schedule.routes.js` | `pages/trainer/TrainerSchedule.jsx`, `pages/admin/AttendanceManagement.jsx`, `pages/trainer/TrainerAttendance.jsx`, `services/schedule.service.js` |
| **Member 07** | Member Progress & WebSockets | `ProgressRecord.model.js` (+ `Notification`) | `controllers/progress.controller.js`, `routes/progress.routes.js`, `sockets/socketHandler.js` | `pages/member/MyProgress.jsx`, `pages/trainer/TrainerMemberProgress.jsx`, `context/SocketContext.jsx`, `services/progress.service.js`, `services/socket.service.js` |
