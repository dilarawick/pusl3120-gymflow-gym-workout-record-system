# GymFlow – Gym Workout Record System (`PUSL3120`)

**GymFlow** is a distributed, real-time full-stack web application built for **PUSL3120 Full-Stack Development**, enabling gym **Members**, **Trainers**, and **Administrators** to manage memberships, trainer assignments, multi-exercise workout plans, session tracking, training schedules, fitness progress analytics, and real-time WebSocket notifications.

---

## Tech Stack & PUSL3120 Requirement Mapping

| Layer | Technology | PUSL3120 Requirement Satisfied |
|---|---|---|
| **Frontend Client** | React 19 + Vite + Recharts + Lucide | Dynamic HTML/CSS/JS SPA with interactive role dashboards |
| **Backend Server** | Node.js + Express (ES Modules) | Server-side JavaScript REST web-service API + MVC & OOP |
| **Database** | MongoDB 7 + Mongoose | 7 CRUD entities (1 entity per group member) |
| **Real-Time** | Socket.IO (WebSockets) | Multi-client real-time occupancy, trainer feedback & notifications |
| **Security** | JWT + `bcryptjs` + RBAC Middleware | Registration, login, password hashing & Admin/Trainer/Member roles |
| **Testing** | Vitest + RTL, Jest + Supertest, Playwright, UAT | Unit, Integration, System (E2E) & Usability Testing protocols |
| **CI/CD & Metrics** | GitHub Actions + ESLint + SonarCloud | Automated CI pipeline & static code analysis metrics |
| **Deployment** | Docker Compose (`client`, `server`, `mongodb`) | Distributed multi-container deployment |

---

## Repository Structure

```text
pusl3120-gymflow-gym-workout-record-system/
├── .github/
│   ├── workflows/ci.yml              # GitHub Actions CI/CD (Lint, Unit, Integration, SonarCloud, Docker)
│   └── PULL_REQUEST_TEMPLATE.md      # PR checklist for 7-member collaboration
├── client/                           # React + Vite Frontend Container
│   ├── public/                       # GymFlow banners, icons & visual assets
│   ├── src/
│   │   ├── assets/                   # Brand assets
│   │   ├── components/               # Shared UI components (AttendanceCalendar, ProgressModal)
│   │   ├── context/                  # AuthContext & SocketContext providers
│   │   ├── hooks/                    # useAuth & useSocket custom hooks
│   │   ├── pages/
│   │   │   ├── auth/                 # LoginPage & RegisterPage (Member 01)
│   │   │   ├── admin/                # AdminDashboard + Overview, Members, Trainers, Memberships, Attendance, Workouts, Settings
│   │   │   ├── trainer/              # TrainerDashboard + Overview, Members, Plans, Tracking, Schedule, Attendance, Progress, Settings
│   │   │   └── member/               # MemberDashboard + Overview, MyTrainer, MyAttendance, Plans, Completed, History, Progress, Membership
│   │   ├── services/                 # Modular REST API & Socket.IO client services (M01–M07)
│   │   ├── store/                    # Shared external stores (server-backed attendanceStore)
│   │   ├── styles/                   # GymFlow dark + lime theme stylesheets
│   │   ├── App.jsx                   # Role-aware root router shell
│   │   └── main.jsx                  # Application entry point
│   ├── tests/                        # Vitest + React Testing Library frontend unit tests
│   ├── Dockerfile                    # Multi-stage Vite build + Nginx reverse proxy
│   ├── nginx.conf                    # SPA fallback + /api & /socket.io container proxy
│   └── vite.config.js                # Dev server proxy + Vitest config
├── server/                           # Node.js + Express + Socket.IO Backend Container
│   ├── src/
│   │   ├── config/                   # Environment & Mongoose database connection
│   │   ├── controllers/              # 7 MVC controllers (auth, member, trainer, workoutPlan, workoutSession, schedule, progress)
│   │   ├── domain/                   # OOP Inheritance hierarchy (BaseAccount -> Member, Trainer, Admin)
│   │   ├── middleware/               # JWT verification, RBAC role guards & global error handling
│   │   ├── models/                   # 7 Mongoose CRUD schemas (1 per group member)
│   │   ├── routes/                   # Modular Express REST routers (/api/*)
│   │   ├── services/                 # BaseCrudService (DRY/SOLID persistence layer)
│   │   ├── sockets/                  # Event-based Socket.IO real-time hub
│   │   ├── utils/                    # Standardized JSON response helpers
│   │   ├── app.js                    # Express app factory (exported for Supertest)
│   │   └── server.js                 # HTTP + WebSocket server bootstrap
│   ├── tests/
│   │   ├── unit/                     # Jest OOP domain & service unit tests
│   │   └── integration/              # Jest + Supertest REST API integration tests
│   └── Dockerfile                    # Production Node.js container
├── database/
│   ├── init-mongo.js                 # MongoDB Docker initialization & unique indexes
│   ├── seeds/sampleData.json         # Seed fixtures matching UI demo personas
│   └── README.md                     # 7-entity CRUD schema & endpoint catalog
├── tests/
│   ├── e2e/                          # Playwright cross-stack system tests
│   └── uat/                          # Manual System Test Plan & Usability Testing / Ethics protocol
├── docs/
│   ├── architecture/                 # Mermaid UML Component & OOP Class diagrams
│   ├── ASSESSMENT_2_CHECKLIST.md     # PUSL3120 Assessment 2 compliance & D1/D2/D3 tracker
│   ├── MEMBER_IMPLEMENTATION_GUIDE.md # Step-by-step guide for all 7 members to add final code
│   └── team-work-distribution.md     # File ownership map for Members 01–07
├── docker-compose.yml                # Multi-container orchestration (client + server + mongodb)
├── sonar-project.properties          # Static code analysis metrics config
└── package.json                      # Root convenience scripts
```

---

## Final Feature Scope & 7-Member Comment Guides

All assigned module files in `client/src/` and `server/src/` contain **comment-only implementation guides** (no pre-filled code) so each team member writes and commits their own code. See [docs/MEMBER_IMPLEMENTATION_GUIDE.md](docs/MEMBER_IMPLEMENTATION_GUIDE.md) for the full ownership checklist.

- **Member 01 – Auth & Security:** Public Member registration, role-verified login with "Remember me" (1-day vs 30-day session), 15-minute inactivity auto-logout, multi-tab session sync, brute-force rate limiting (HTTP 429), and authenticated password change (`POST /api/auth/password`) that revokes other devices' sessions.
- **Member 02 – Member, Membership & Admin Overview:** Admin Member CRUD (generating a one-time temporary password, trainer assignment, and membership plan snapshot with `startDate`/`endDate`/`paid`), Membership Plan CRUD (HTTP 409 deletion guard when members are assigned), Member `MyMembership` + Change Password, live `GET /api/admin/overview` metrics/activity feed, and Admin Settings (`profile`, `gym`, `notifications`).
- **Member 03 – Trainer Management:** Admin Trainer CRUD with one-time temporary password, Trainer self-profile editing (`GET/PUT /api/profile`), Member assigned-trainer view (`GET /api/my-trainer`) with upcoming scheduled sessions, and dynamic Trainer Overview stats (completed sessions & training hours).
- **Member 04 – Workout Plan Management:** Role-scoped Workout Plans (`GET/POST/PUT/DELETE /api/plans`), Admin & Trainer dynamic multi-exercise editors (sets, reps, rest, `Weight Training` category), history-safe reassignment, and Member daily exercise checklist toggling (`PUT /api/plans/:id/progress`).
- **Member 05 – Workout Tracking Management:** Snapshot `workout_logs` preserving history across plan edits/deletions, Trainer/Admin status override (`Completed` / `Pending` via `PUT /api/workouts/:id`), and client-side derivation of unfinished workouts (`Pending` today, `Missed` afterwards).
- **Member 06 – Training Schedule & Attendance:** Trainer-booked training sessions (`GET/POST/PUT/DELETE /api/schedule`) visible to assigned members, server-backed attendance (`GET/PUT/DELETE /api/attendance`) with 10-second & focus auto-refresh (`attendanceStore.js`), shared `AttendanceCalendar` & `AttendanceHistory`, and read-only Member `MyAttendance` portal.
- **Member 07 – Member Progress & WebSockets:** Trainer-updated fitness goals & current/target weights (`GET /api/progress`, `PUT /api/progress/:memberId`, daily `weight_log`, and `ProgressModal`), Member `MyProgress` analytics (Recharts weekly bar & category pie charts, Goal/Weight & Workout Status cards, dynamic locked/achieved milestones), and real-time Socket.IO notifications.

---

## Getting Started

### 1. Local Development
```bash
# Install dependencies for both client and server
npm run install:all

# Start the React Vite frontend (http://localhost:5173)
npm run dev:client

# Start the Node.js + Socket.IO backend (http://localhost:5000)
npm run dev:server
```

### 2. Quality & Testing
```bash
# Run ESLint static code analysis across client and server
npm run lint

# Run Vitest (client) and Jest + Supertest (server) test suites
npm test
```

### 3. Distributed Container Deployment (Docker Compose)
```bash
docker compose up --build -d
```
- **Client UI:** `http://localhost:8080`
- **Backend API & Socket.IO:** `http://localhost:5000/api/health`
- **MongoDB:** `mongodb://localhost:27017/gymflow`
