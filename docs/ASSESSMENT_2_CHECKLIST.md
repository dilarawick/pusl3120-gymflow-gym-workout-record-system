# PUSL3120 Assessment 2 – GymFlow Compliance Checklist (60% Group Coursework)

Use this checklist to verify that every **Assessment 2** technical, testing, DevOps, and deliverable requirement is covered as your 7-member team builds **GymFlow**.

---

## 1. Functional & Technical Requirements

| Requirement | Status in Repo | Where It Lives |
|---|---|---|
| **Approved Topic:** Gym Workout Record System | Included | Full monorepo (`client/`, `server/`, `database/`) |
| **Frontend Client:** HTML, CSS, JavaScript (React + Vite) | Included | `client/` (`index.html`, `src/styles/App.css`, `src/pages/`) |
| **Backend Server:** Node.js server-side JavaScript (Express) | Included | `server/` (`src/app.js`, `src/server.js`, `src/routes/`, `src/controllers/`) |
| **Database:** MongoDB + Mongoose via REST web-service APIs | Included | `database/init-mongo.js`, `server/src/config/db.js`, `server/src/models/` |
| **No Prohibited Tech:** No Firebase, .NET, C#, or PHP | Verified | Strict React + Node.js + MongoDB + Socket.IO stack |
| **WebSockets:** Multi-client real-time communication | Included | `server/src/sockets/socketHandler.js`, `client/src/context/SocketContext.jsx`, `client/src/services/socket.service.js` |
| **Interactive UI:** Keyboard & mouse forms, modals, filters, charts | Included | `client/src/pages/` (`auth/`, `admin/`, `trainer/`, `member/`) |
| **Distributed / Containers:** Runs across multiple containers | Included | `docker-compose.yml` (`client`, `server`, `mongodb`), `client/Dockerfile`, `server/Dockerfile` |
| **Security:** Registration, Login, bcrypt hashing, JWT, RBAC | Included | Member 01 (`auth.controller.js`, `auth.middleware.js`, `role.middleware.js`, `LoginPage.jsx`, `RegisterPage.jsx`) |
| **OOP & Event-Based Scripting (ALO 1 & FAQ):** Inheritance (base + 3 subclasses) & MVC/SOLID/DRY | Included | `server/src/domain/AccountHierarchy.js`, `server/src/services/BaseCrudService.js`, `server/src/sockets/socketHandler.js` |
| **1 CRUD Entity per Group Member (7 Members = 7 Entities)** | Included | M01 `User`, M02 `MemberProfile`, M03 `TrainerProfile`, M04 `WorkoutPlan`, M05 `WorkoutSession`, M06 `TrainingSchedule`, M07 `ProgressRecord` |

---

## 2. Testing & Static Code Analysis Requirements (Testing – 20%)

| Testing Type | Tool / Artifact | Location in Repo |
|---|---|---|
| **Frontend Unit Tests** | Vitest + React Testing Library | `client/tests/unit/` |
| **Backend Unit Tests** | Jest (OOP classes, services, middleware) | `server/tests/unit/domain.test.js` |
| **API / DB Integration Tests** | Jest + Supertest + `mongodb-memory-server` | `server/tests/integration/health.test.js` |
| **Automated System (E2E) Tests** | Playwright | `tests/e2e/playwright.config.js`, `tests/e2e/specs/gymflow.spec.js` |
| **Manual System Test Plan** | Structured test matrix (ST-01 to ST-07) | `tests/uat/system-test-plan.md` |
| **Usability / UAT Testing** | Participant cohort, protocol, SUS results, modifications & University ethics | `tests/uat/usability-testing-protocol.md` |
| **Static Code Analysis Metrics** | ESLint + SonarCloud | `client/eslint.config.js`, `server/eslint.config.js`, `sonar-project.properties` |

---

## 3. DevOps & Version Control Requirements (CI/CD – 10%)

- **CI/CD Pipeline:** `.github/workflows/ci.yml` (runs Frontend ESLint/Vitest/Build, Backend ESLint/Jest/Supertest, optional SonarCloud scan, and Docker Compose build verification).
- **Pull Request Workflow:** `.github/PULL_REQUEST_TEMPLATE.md` for clean branch/PR evidence across all 7 members.
- **No Cache Folders Committed:** `.gitignore` excludes `node_modules/`, `dist/`, `coverage/`, `.env`, and Playwright reports.
- **Real Names on GitHub (D2 Rule):** Every member must configure their real full name on their GitHub account and Git commits.

---

## 4. Coursework Deliverables Checklist (Deadline: Fri 15th Jan 2027 10:30 GMT)

### D1 – Project Report (Single PDF, <= 2,000 words)
- [ ] **Page 1:** Working link to this GitHub Classroom repository + working link to unlisted YouTube video.
- [ ] **Requirements (~400 words):** Target users (Admin, Trainer, Member), benefits over existing systems, prioritised functionality per user type.
- [ ] **Design (~500 words):** Distributed container architecture + UML Component & Class diagrams (`docs/architecture/system-architecture.md`), MVC/SOLID/DRY code examples, rationale.
- [ ] **Testing (~400 words):** Manual & automated Unit/Integration/System tests with selected code excerpts + Usability testing (participant count, protocol, results, modifications, University ethics).
- [ ] **DevOps Pipeline (~400 words):** Actual `.github/workflows/ci.yml` code explained in relation to lecture theory + Git workflow & Docker dev environment.
- [ ] **Evaluation (~300 words):** Delivered vs. planned functionality, usefulness of techniques/technologies, lessons learned.
- [ ] **Appendix (excluded from word count):** Signed **Generative AI Declaration** form from the DLE.

### D2 – Source Code (GitHub Classroom Repository)
- [ ] All 7 members have committed their own code & tests under their real names.
- [ ] Zero `node_modules/` or secret `.env` files committed.
- [ ] Repository is accessible to markers via the link on Page 1 of D1.

### D3 – Video Demonstration (Unlisted YouTube, <= 8 minutes)
- [ ] Single unlisted YouTube video accessible for at least 2 months after submission.
- [ ] Screen-recorded with **real human voice narration** (no TTS/AI voice); each of the 7 members presents their own module.
- [ ] Demonstrates both **working application functionality** (including login/RBAC, CRUD, and live WebSockets across clients) and **supporting processes** (tests running & GitHub Actions CI/CD pipeline running).
