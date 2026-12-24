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
│   │   ├── context/                  # AuthContext & SocketContext providers
│   │   ├── hooks/                    # useAuth & useSocket custom hooks
│   │   ├── pages/
│   │   │   ├── auth/                 # LoginPage & RegisterPage (Member 01)
│   │   │   ├── admin/                # AdminDashboard + Members, Trainers, Memberships, Attendance, Workouts, Settings
│   │   │   ├── trainer/              # TrainerDashboard + Members, Plans, Tracking, Schedule, Attendance, Progress, Settings
│   │   │   └── member/               # MemberDashboard + MyTrainer, Plans, Completed, History, Progress, Membership
│   │   ├── services/                 # Modular REST API & Socket.IO client services (M01–M07)
│   │   ├── store/                    # Shared external stores (attendanceStore)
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
