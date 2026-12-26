# 🎓 MASTER PROJECT SPECIFICATION & CONTEXT BLUEPRINT
## Project: Student Academic & Placement Hub
**Target AI:** Claude / Any Documentation Generator  
**Purpose:** Generating College Lab Mini-Project Report, Synopsis, and Formal Documentation  
**Academic Context:** B.Tech Information Technology / Computer Science — MERN Stack Lab Practical

---

## 1. PROJECT METADATA & EXECUTIVE SUMMARY

* **Project Title:** Student Academic & Placement Hub
* **Student Name:** Priyanshu Agrawal
* **Department:** Information Technology (B.Tech IT)
* **Domain:** Full-Stack Web Development (MERN Stack)
* **Database Type:** Cloud-hosted MongoDB Atlas (No local database required)
* **Architecture:** Decoupled Client-Server RESTful Single-Page Application (SPA)
* **Primary Objective:** Unify semester academic performance tracking (continuous marks evaluation + mandatory 75% attendance threshold monitoring) with structured technical placement preparation tracking across 10 core computer science topics, complemented by a Training & Placement Officer (TPO) Faculty Admin oversight panel.

---

## 2. COMPLETE TECHNOLOGY STACK SPECIFICATIONS

| Layer | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | v18.3.1 | Declarative component architecture, Virtual DOM reactivity, React Hooks (`useState`, `useEffect`) |
| **Build Tool & Bundler** | Vite | v6.1.0 | Fast ES-module HMR (Hot Module Replacement) and optimized production compilation |
| **Client-Side Routing**| React Router DOM | v6.28.2 | SPA client-side routing, route protection (`ProtectedRoute`, `AdminRoute`, `PublicRoute`) |
| **Icons & Design** | Lucide React | v0.475.0 | SVG iconography matching clean modern blue-white UI design system |
| **Styling** | Pure CSS3 | - | Custom CSS design tokens, responsive CSS Grid / Flexbox, zero heavy UI frameworks |
| **HTTP Client** | Fetch API | Native | Asynchronous promise-based network requests with Authorization Bearer header injection |
| **Backend Runtime** | Node.js | v22.17.0 | Single-threaded event-driven asynchronous non-blocking I/O |
| **API Framework** | Express.js | v4.21.2 | Minimalist web framework, custom middleware pipelines, RESTful routing |
| **Database Engine** | MongoDB Atlas | Cloud M0 | Fully managed cloud NoSQL database deployment (Replica set: `cluster1.fsarls7.mongodb.net`) |
| **Object Data Modeling**| Mongoose | v8.9.5 | Schema enforcement, path-level validations, pre-hooks, compound indexing |
| **Password Security** | bcryptjs | v2.4.3 | Adaptive one-way cryptographic hashing with 10 computational salt rounds |
| **Authentication** | jsonwebtoken (JWT)| v9.0.2 | Stateless signed bearer tokens (HMAC SHA-256) encoding `studentId` and `role` |
| **CORS & Environment** | cors, dotenv | v2.8 / v16.4 | Cross-Origin Resource Sharing control and environment variable isolation |

---

## 3. FULL PROJECT DIRECTORY STRUCTURE

```text
Student Academic & Placement Hub/
│
├── client/                               # Frontend Application
│   ├── src/
│   │   ├── components/                   # Reusable UI Components
│   │   │   ├── AcademicTable.jsx         # CRUD Table with Score Badges & Attendance Flags
│   │   │   ├── Layout.jsx                # Responsive Layout with Sidebar & Dynamic Navbar
│   │   │   ├── Navbar.jsx                # Header with Student/Admin Badge & Mobile Toggle
│   │   │   ├── PlacementProgress.jsx     # Dynamic Readiness Progress Bar & Topic Counters
│   │   │   ├── ProtectedRoute.jsx        # Route Guards (Student, Admin, Public Redirects)
│   │   │   ├── Sidebar.jsx               # Navigation with Active Highlighting & Role-Aware Links
│   │   │   └── StatCard.jsx              # Reusable KPI Performance Metric Card
│   │   ├── pages/                        # View Pages
│   │   │   ├── Academics.jsx             # Academic Records CRUD (Add, Edit, Delete, Read)
│   │   │   ├── AdminDashboard.jsx        # TPO Overview (Batch KPIs, Defaulters, Shortlist)
│   │   │   ├── AdminPlacementReady.jsx   # Campus Recruitment Drive Filter & Shortlisting
│   │   │   ├── AdminStudents.jsx         # Student Directory with Search, Filter & Full Dossier
│   │   │   ├── Dashboard.jsx             # Dynamic Student Dashboard (Real-time Analytics)
│   │   │   ├── Login.jsx                 # Dual-Role Authentication Portal with Quick-Fill
│   │   │   ├── Placement.jsx             # 10 Core Placement Topics Tracker with Filters
│   │   │   ├── Profile.jsx               # Student Profile Viewer & Updater
│   │   │   └── Register.jsx              # Student Registration with Topic Auto-Init
│   │   ├── services/
│   │   │   └── api.js                    # Centralized Fetch API Wrapper with JWT Interceptor
│   │   ├── App.jsx                       # Client-side Route Architecture & Role Redirection
│   │   ├── index.css                     # Complete Blue & White Design System & Variables
│   │   └── main.jsx                      # App Mounting Point with BrowserRouter
│   ├── index.html                        # HTML5 Document Entry
│   ├── vite.config.js                    # Vite Port 5173 Configuration
│   ├── package.json                      # Client Dependencies & Scripts
│   ├── .env                              # VITE_API_URL=http://localhost:5000/api
│   └── .env.example                      # Client Environment Template
│
├── server/                               # Backend Application
│   ├── config/
│   │   └── db.js                         # MongoDB Atlas Connection with Diagnostic Logs
│   ├── controllers/
│   │   ├── academicController.js         # Academic Records CRUD & Student-Level Scoping
│   │   ├── adminController.js            # Batch Analytics, Dossier Inspection & Cascade Delete
│   │   ├── authController.js             # Register, bcrypt Hash, JWT Issue & Admin Seeder
│   │   ├── placementController.js        # Placement Progress Tracking & Dynamic Statistics
│   │   └── studentController.js          # Student Profile Retrieval & Field Updates
│   ├── middleware/
│   │   ├── authMiddleware.js             # JWT Bearer Token Verification & Role Decoding
│   │   ├── errorMiddleware.js            # Centralized Error Formatter (Mongoose & Cast Errors)
│   │   └── loggerMiddleware.js           # Custom Request Logging (Method, Route, Status, Time)
│   ├── models/
│   │   ├── Academic.js                   # Academic Schema (Marks validation & Attendance)
│   │   ├── Placement.js                  # Placement Schema (10 Predefined Topics & Enums)
│   │   └── Student.js                    # Student Schema (Unique Email, Hash, Role: Student/Admin)
│   ├── routes/
│   │   ├── academicRoutes.js             # /api/academics Routes
│   │   ├── adminRoutes.js                # /api/admin Routes (Admin RBAC Protected)
│   │   ├── authRoutes.js                 # /api/auth Routes (Public)
│   │   ├── placementRoutes.js            # /api/placement Routes
│   │   └── studentRoutes.js              # /api/students Routes
│   ├── server.js                         # Application Bootstrap, Route Mounting & Server Start
│   ├── test-suite.js                     # Automated Unit & Schema Test Suite (17 Tests)
│   ├── package.json                      # Server Dependencies & Scripts
│   ├── .env                              # Active Live MongoDB Atlas Connection Configuration
│   ├── .env.example                      # Server Environment Template
│   └── .gitignore                        # Git Exclusions
│
├── README.md                             # Comprehensive Technical Documentation
├── HOW_TO_RUN.md                         # Quick Execution, Demo Accounts & Viva Testing Guide
└── VIVA_PREPARATION.md                   # 29 Detailed Viva Voce Questions & Answers
```

---

## 4. DATABASE MODELS & SCHEMA SPECIFICATIONS

### A. Student Model (`server/models/Student.js`)
* Collection Name: `students`
* Fields:
  * `name`: String, required, trimmed.
  * `email`: String, required, unique, lowercase, regex-validated (`/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/`).
  * `password`: String, required, minlength: 6 (stored as salted bcrypt hash, never plain text).
  * `branch`: String, required (e.g., Information Technology, Computer Science).
  * `semester`: Number, required, min: 1, max: 8.
  * `role`: String, enum: `['student', 'admin']`, default: `'student'`.
  * `createdAt`: Date, default: `Date.now`.

### B. Academic Model (`server/models/Academic.js`)
* Collection Name: `academics`
* Fields:
  * `studentId`: ObjectId, ref: `'Student'`, required, indexed for fast student query isolation.
  * `subjectName`: String, required, trimmed.
  * `subjectCode`: String, required, trimmed, uppercase (e.g., `IT601`, `CS502`).
  * `marksObtained`: Number, required, min: 0, custom validator: `marksObtained <= maxMarks`.
  * `maxMarks`: Number, required, min: 1 (typically 100).
  * `attendance`: Number, required, min: 0, max: 100 (percentage).
  * `createdAt`: Date, default: `Date.now`.

### C. Placement Model (`server/models/Placement.js`)
* Collection Name: `placements`
* Compound Index: `{ studentId: 1, topicName: 1 }` with `{ unique: true }` to guarantee zero duplicate topic assignments per student.
* Fields:
  * `studentId`: ObjectId, ref: `'Student'`, required, indexed.
  * `topicName`: String, required.
  * `category`: String, required (`Core CS`, `Web Development`, `Programming`, `Database`, `General`).
  * `status`: String, enum: `['Not Started', 'In Progress', 'Completed']`, default: `'Not Started'`.
* **10 Predefined Standard Topics Initialized on Registration:**
  1. *Data Structures and Algorithms* (Category: Core CS)
  2. *DBMS* (Category: Core CS)
  3. *Operating Systems* (Category: Core CS)
  4. *Computer Networks* (Category: Core CS)
  5. *Object-Oriented Programming* (Category: Programming)
  6. *Aptitude* (Category: General)
  7. *HTML, CSS and JavaScript* (Category: Web Development)
  8. *React.js* (Category: Web Development)
  9. *Node.js and Express.js* (Category: Web Development)
  10. *MongoDB* (Category: Database)

---

## 5. COMPLETE REST API ENDPOINTS SPECIFICATION

### Authentication Module (`/api/auth`)
* `POST /api/auth/register`
  * Body: `{ name, email, password, branch, semester }`
  * Validates inputs, checks duplicate email, hashes password with 10 bcrypt salt rounds, inserts Student, automatically initializes the 10 placement topics in Atlas. If topic creation fails, triggers rollback deletion of the student.
  * Returns: `{ success: true, token, student: { id, name, email, branch, semester, role } }`
* `POST /api/auth/login`
  * Body: `{ email, password }`
  * Queries user by email, executes `bcrypt.compare`, signs JWT token `{ studentId, role }` with one-hour expiry.
  * Returns: `{ success: true, token, student }`

### Student Profile Module (`/api/students`) — Protected
* `GET /api/students/me` — Retrieves authenticated student's profile (excludes password hash).
* `PUT /api/students/me` — Updates `name`, `branch`, and `semester` (validates semester 1-8; email remains immutable).

### Academic Records Module (`/api/academics`) — Protected & Isolated
* `GET /api/academics` — Retrieves all academic records for `req.studentId`, sorted by `createdAt: -1`.
* `POST /api/academics` — Creates academic record for `req.studentId`. Validates marks $\ge 0$, max $> 0$, marks $\le$ max, attendance $\in [0, 100]$.
* `PUT /api/academics/:id` — Updates record matching `{ _id: req.params.id, studentId: req.studentId }`.
* `DELETE /api/academics/:id` — Deletes record matching `{ _id: req.params.id, studentId: req.studentId }`.

### Placement Preparation Module (`/api/placement`) — Protected & Isolated
* `GET /api/placement` — Retrieves the student's 10 topics with dynamically computed metrics (`totalTopics`, `completedTopics`, `inProgressTopics`, `notStartedTopics`, `progressPercentage`). Self-heals if topics are missing.
* `PUT /api/placement/:id` — Updates status (`Not Started`, `In Progress`, `Completed`) where `studentId: req.studentId`.

### TPO / Faculty Admin Module (`/api/admin`) — Protected (RBAC: Admin Only)
* `GET /api/admin/overview` — Macro college batch metrics: Total Students, Total Subjects, Batch Average Marks %, Batch Average Attendance %, Batch Placement Readiness %, Attendance Defaulters count (<75%), and Placement Drive Ready count (&ge;70%).
* `GET /api/admin/students` — Complete directory of all registered students enriched with computed total subjects, average score %, average attendance %, and placement completion %.
* `GET /api/admin/students/:id` — Full individual student dossier returning student profile, all semester marks records, and current status of all 10 placement topics.
* `DELETE /api/admin/students/:id` — Permanently removes student and cascades deletion to all their academic and placement documents in Atlas.

---

## 6. MATHEMATICAL FORMULAS & COMPUTATION LOGIC

### 1. Subject Marks Percentage:
$$\text{Subject Score \%} = \left(\frac{\text{marksObtained}}{\text{maxMarks}}\right) \times 100$$

### 2. Student Overall Average Marks Percentage:
$$\text{Overall Avg Marks \%} = \frac{1}{N} \sum_{i=1}^{N} \left(\frac{\text{marksObtained}_i}{\text{maxMarks}_i} \times 100\right)$$
*(Implemented using JavaScript Array `reduce()`)*

### 3. Student Overall Average Attendance Percentage:
$$\text{Overall Avg Attendance \%} = \frac{1}{N} \sum_{i=1}^{N} \text{attendance}_i$$
* **Attendance Defaulter Condition:** If $\text{Overall Avg Attendance} < 75\%$, trigger `isAttendanceShort = true` with visual warning badge.

### 4. Placement Readiness Percentage:
$$\text{Placement Readiness \%} = \text{round}\left(\frac{\text{Completed Topics}}{\text{Total Topics (10)}} \times 100\right)$$
* **Placement-Ready Benchmark:** If $\text{Placement Readiness} \ge 70\%$, candidate is classified as `Drive Eligible`.

---

## 7. SECURITY & DATA ISOLATION ARCHITECTURE

1. **Stateless JWT Authentication:**
   * Tokens are signed using `process.env.JWT_SECRET` with HMAC SHA-256.
   * Format: `HttpOnly session cookie`.
   * Verified by Express middleware which extracts `req.studentId` and `req.userRole`.
2. **One-Way Password Encryption:**
   * Implemented with `bcryptjs` using 10 computational salt rounds (`$2a$10$...`). Plain-text passwords are never persisted.
3. **Strict Data Isolation (Multi-Tenant Scoping):**
   * Students cannot access or tamper with other students' records. Every database query strictly binds to `req.studentId`:
     ```javascript
     Academic.findOne({ _id: req.params.id, studentId: req.studentId });
     ```
4. **Role-Based Access Control (RBAC):**
   * Express middleware `adminMiddleware` intercepts `/api/admin/*` routes.
   * If `req.userRole !== 'admin'`, returns HTTP `403 Forbidden`.
5. **Database Secrets Security:**
   * Cloud connection strings, passwords, and JWT secrets are encapsulated within `server/.env`.
   * Never exposed to frontend bundles or committed to Git (`.gitignore` enforced).

---

## 8. LIVE VERIFICATION & DEMO CREDENTIALS

* **Cloud Cluster:** MongoDB Atlas M0 Sandbox (`cluster1.fsarls7.mongodb.net`)
* **Database Name:** `studentHub`
* **Backend Dev URL:** `http://localhost:5000`
* **Frontend Dev URL:** `http://localhost:5173`
* **Pre-Seeded Demo Accounts:**
  * **Student Portal:** `priyanshu.it@college.edu` / your registered password
  * **TPO Admin Portal:** `admin@college.edu` / your configured administrator password
* **Automated Unit & Schema Tests:**
  * Executable via `npm test` in `server/`.
  * **17/17 Tests Verified & Passing** covering bcrypt hashing, JWT issuance/rejection, placement topic lists, Mongoose validators, and schema constraints.


## Security configuration

See [SECURITY_SETUP.md](SECURITY_SETUP.md) for required configuration and migration steps. Register a student account instead of using published demo credentials. The administrator is provisioned only using configured server-side environment variables.
