# GymFlow – Step-by-Step Implementation Guide for All 7 Team Members

Welcome to the **GymFlow (`PUSL3120`)** repository!

All source and test files across `client/src/`, `client/tests/`, `server/src/`, `server/tests/`, `database/init-mongo.js`, and `tests/e2e/specs/` contain **comment-only guides** (no pre-filled code snippets) explaining who owns each file and what final implementation to add there.

This guarantees that **each of the 7 group members writes, commits, and pushes their own full-stack code and tests under their own GitHub account**, providing genuine individual version-control history for the **PUSL3120 assessment rubric (CI/CD 10%, Software 30%, Testing 20%)**.

---

## Mandatory PUSL3120 Git Rules (Before Pushing)

1. **Use Your Real Name on Git & GitHub** *(Coursework D2 Requirement: "Use your real names for your GitHub account, not nick names")*.
2. **Never Commit `node_modules`, `dist`, or `.env` files** (`.gitignore` already excludes these).
3. **Work on Your Own Feature Branch** (for example, `feature/member-01-auth-security`) and open a Pull Request into `develop` / `main`.
4. **Verify Lint & Tests Pass Locally** (`npm run lint` and `npm test`) before merging your Pull Request.

---

## 5-Step Workflow for Every Team Member

1. **Mongoose Entity Schema (`server/src/models/`):** Open your assigned model file and implement your Mongoose schema fields, validators, enums, and references below the header comment.
2. **Express Controller & Route (`server/src/controllers/` & `server/src/routes/`):** Implement your asynchronous CRUD handlers and wire them to your Express router (and mount in `server/src/routes/index.js`).
3. **Frontend API / Socket Service (`client/src/services/`):** Implement your asynchronous REST calls (using `client/src/services/apiClient.js`) or Socket.IO client handlers.
4. **Frontend React Pages (`client/src/pages/`):** Implement your assigned UI components referencing the GymFlow UI design and existing CSS classes in `client/src/styles/App.css`.
5. **Automated Tests (`client/tests/` & `server/tests/`):** Add your Vitest + React Testing Library frontend unit tests and Jest + Supertest backend integration tests.

---

## File Ownership Checklist (Members 01–07)

- **Member 01 – User Authentication & Security**
  - Backend: `server/src/models/User.model.js`, `server/src/domain/AccountHierarchy.js`, `server/src/middleware/auth.middleware.js`, `server/src/middleware/role.middleware.js`, `server/src/controllers/auth.controller.js`, `server/src/routes/auth.routes.js`
  - Frontend: `client/src/pages/auth/LoginPage.jsx`, `client/src/pages/auth/RegisterPage.jsx`, `client/src/context/AuthContext.jsx`, `client/src/hooks/useAuth.js`, `client/src/services/auth.service.js`
  - Tests: `client/tests/unit/LoginPage.test.jsx`, `server/tests/unit/domain.test.js`

- **Member 02 – Member Management**
  - Backend: `server/src/models/MemberProfile.model.js`, `server/src/controllers/member.controller.js`, `server/src/routes/member.routes.js`
  - Frontend: `client/src/pages/admin/MemberManagement.jsx`, `client/src/pages/admin/MembershipManagement.jsx`, `client/src/pages/member/MyMembership.jsx`, `client/src/pages/trainer/TrainerMembers.jsx`, `client/src/services/member.service.js`

- **Member 03 – Trainer Management**
  - Backend: `server/src/models/TrainerProfile.model.js`, `server/src/controllers/trainer.controller.js`, `server/src/routes/trainer.routes.js`
  - Frontend: `client/src/pages/admin/TrainerManagement.jsx`, `client/src/pages/member/MyTrainer.jsx`, `client/src/pages/trainer/TrainerOverview.jsx`, `client/src/pages/trainer/TrainerSettings.jsx`, `client/src/services/trainer.service.js`

- **Member 04 – Workout Plan Management**
  - Backend: `server/src/models/WorkoutPlan.model.js`, `server/src/controllers/workoutPlan.controller.js`, `server/src/routes/workoutPlan.routes.js`
  - Frontend: `client/src/pages/trainer/TrainerWorkoutPlans.jsx`, `client/src/pages/member/MemberWorkoutPlans.jsx`, `client/src/pages/admin/WorkoutManagement.jsx`, `client/src/services/workoutPlan.service.js`

- **Member 05 – Workout Tracking Management**
  - Backend: `server/src/models/WorkoutSession.model.js`, `server/src/controllers/workoutSession.controller.js`, `server/src/routes/workoutSession.routes.js`
  - Frontend: `client/src/pages/trainer/TrainerWorkoutTracking.jsx`, `client/src/pages/member/CompletedWorkouts.jsx`, `client/src/pages/member/WorkoutHistory.jsx`, `client/src/services/workoutSession.service.js`

- **Member 06 – Training Schedule Management**
  - Backend: `server/src/models/TrainingSchedule.model.js`, `server/src/controllers/schedule.controller.js`, `server/src/routes/schedule.routes.js`
  - Frontend: `client/src/pages/trainer/TrainerSchedule.jsx`, `client/src/pages/admin/AttendanceManagement.jsx`, `client/src/pages/trainer/TrainerAttendance.jsx`, `client/src/pages/member/MyAttendance.jsx`, `client/src/components/AttendanceCalendar.jsx`, `client/src/store/attendanceStore.js`, `client/src/services/schedule.service.js`

- **Member 07 – Member Progress & WebSocket Communication**
  - Backend: `server/src/models/ProgressRecord.model.js`, `server/src/controllers/progress.controller.js`, `server/src/routes/progress.routes.js`, `server/src/sockets/socketHandler.js`
  - Frontend: `client/src/pages/member/MyProgress.jsx`, `client/src/pages/trainer/TrainerMemberProgress.jsx`, `client/src/components/ProgressModal.jsx`, `client/src/context/SocketContext.jsx`, `client/src/hooks/useSocket.js`, `client/src/services/progress.service.js`, `client/src/services/socket.service.js`
