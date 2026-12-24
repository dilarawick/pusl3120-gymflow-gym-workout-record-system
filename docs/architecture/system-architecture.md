# GymFlow System & Software Architecture (PUSL3120 Design Reference)

## 1. Distributed Component Architecture

GymFlow runs as a 3-tier distributed container architecture (`client`, `server`, `mongodb`) orchestrated via Docker Compose.

```mermaid
flowchart LR
  subgraph ClientContainer["Client Container (Nginx + React Vite SPA)"]
    UI["Role Portals (Admin / Trainer / Member)"]
    Services["REST Fetch & Socket.IO Client Services"]
    UI --> Services
  end

  subgraph ServerContainer["Server Container (Node.js + Express + Socket.IO)"]
    Routes["Express REST Routes (/api/*)"]
    MW["JWT Auth & RBAC Middleware"]
    Controllers["MVC Controllers (M01-M07)"]
    OOP["OOP Domain & BaseCrudService"]
    WS["Socket.IO Real-Time Hub"]
    Routes --> MW --> Controllers --> OOP
  end

  subgraph DbContainer["Database Container (MongoDB 7)"]
    Mongo[("7 Mongoose Collections")]
  end

  Services -- "HTTP/JSON REST" --> Routes
  Services <-- "WebSockets (Bi-directional)" --> WS
  OOP -- "Mongoose ODM" --> Mongo
  Controllers -- "Emit Real-Time Events" --> WS
```

## 2. Object-Oriented Class Hierarchy (ALO 1)

To apply object-oriented scripting principles and polymorphism (`server/src/domain/AccountHierarchy.js`):

```mermaid
classDiagram
  class BaseAccount {
    <<abstract>>
    +String id
    +String name
    +String email
    +String phone
    +String status
    +getRole()* String
    +getPermissions() String[]
    +hasPermission(permission) Boolean
    +toPublicProfile() Object
  }

  class MemberAccount {
    +String membershipTier
    +String fitnessGoal
    +getRole() String
    +getPermissions() String[]
  }

  class TrainerAccount {
    +String specialization
    +Number experienceYears
    +getRole() String
    +getPermissions() String[]
  }

  class AdminAccount {
    +getRole() String
    +getPermissions() String[]
  }

  BaseAccount <|-- MemberAccount
  BaseAccount <|-- TrainerAccount
  BaseAccount <|-- AdminAccount
```

## 3. Design Principles Applied
- **MVC (Model-View-Controller):** Mongoose schemas (`server/src/models/`), React views (`client/src/pages/`), and Express controllers (`server/src/controllers/`).
- **SOLID & DRY:** `BaseCrudService` centralizes reusable asynchronous Mongoose persistence so individual controllers stay concise and single-purpose.
- **Event-Based Scripting:** Both DOM/React custom store subscriptions (`attendanceStore.js`) and bi-directional Socket.IO rooms/broadcasts (`socketHandler.js`).
