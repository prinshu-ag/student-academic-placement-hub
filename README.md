# Student Academic & Placement Hub

> A Full-Stack MERN (MongoDB Atlas, Express.js, React.js, Node.js) Web Application designed for B.Tech Information Technology / Computer Science students for their MERN Stack Lab Practical Examination.

---

## ⚡ QUICK START: HOW TO RUN THIS PROJECT IN 2 STEPS

### 1. Terminal 1 (Start Backend Server):
```powershell
cd "c:\Users\91894\OneDrive\Documents\Student Academic & Placement Hub\server"
npm run dev
```

### 2. Terminal 2 (Start Frontend Client):
```powershell
cd "c:\Users\91894\OneDrive\Documents\Student Academic & Placement Hub\client"
npm run dev
```

👉 **Open in Browser:** **`http://localhost:5173`**

### 🔑 Demo Login Accounts:
* **👨‍🎓 Student Portal:** `priyanshu.it@college.edu` / your registered password
* **🛡️ TPO Admin Portal:** `admin@college.edu` / your configured administrator password

For the dedicated quick execution guide, see **[HOW_TO_RUN.md](file:///c:/Users/91894/OneDrive/Documents/Student%20Academic%20&%20Placement%20Hub/HOW_TO_RUN.md)**.
For oral college viva questions & answers, see **[VIVA_PREPARATION.md](file:///c:/Users/91894/OneDrive/Documents/Student%20Academic%20&%20Placement%20Hub/VIVA_PREPARATION.md)**.

---

## 1. Project Introduction
**Student Academic & Placement Hub** is a centralized web application that allows college students to manage their semester academic records and track their technical placement preparation journey from a single unified dashboard.

The application connects directly to a cloud-hosted **MongoDB Atlas** database, removing any requirement for a local MongoDB Community Server installation.

---

## 2. Problem Statement
College engineering students frequently struggle with:
* Keeping track of multiple semester subjects, marks obtained, and the university-mandated minimum $75\%$ attendance threshold.
* Losing track of technical interview preparation topics (DSA, DBMS, OS, Networks, Full-Stack Web Technologies) spread across scattered notes.
* Fragmented tools: spreadsheets for marks and paper checklists for placement topics.

**Student Academic & Placement Hub** solves this by providing a single, responsive portal with real-time academic analytics and placement readiness indicators.

---

## 3. Project Objectives
* **Secure Student Authentication:** Register and log in using salted bcrypt password hashing and JSON Web Tokens (JWT).
* **Dynamic Performance Dashboard:** Calculate and display real-time subject counts, average marks percentage, and average attendance without hardcoded metrics.
* **Full Academic CRUD:** Allow students to Create, Read, Update, and Delete semester course records with input validations.
* **Placement Topic Tracker:** Track progress across 10 predefined industry-standard computer science topics with dynamic completion statistics.
* **Student Profile Management:** Maintain and update student branch, semester, and name while keeping college email unique and immutable.
* **Cloud Database Storage:** Store and isolate all data securely inside MongoDB Atlas.

---

## 4. Features
* **Modern Blue & White Academic Dashboard:** Polished, responsive UI accessible on desktops, tablets, and mobile devices.
* **Data Isolation & Privacy:** Strict student-level data scoping; a student can never read or modify another student's academic or placement records.
* **Attendance Warning System:** Automatic visual badges highlighting subjects that fall below the mandatory $75\%$ attendance threshold.
* **Real-time Placement Readiness Indicator:** Dynamically computes syllabus coverage percentage and breaks topics into *Not Started*, *In Progress*, and *Completed*.
* **Zero Local Database Hassle:** Pre-configured for MongoDB Atlas cloud connectivity.

---

## 5. Technology Stack

### Frontend
* **React.js (v18.3):** Declarative component-based UI library.
* **Vite (v6.1):** Next-generation lightning-fast build tool and dev server.
* **React Router DOM (v6.28):** Client-side SPA routing and route guards.
* **Lucide React:** Clean, lightweight SVG icon system.
* **Native Fetch API:** Modern asynchronous HTTP requests.
* **Pure CSS3:** Responsive layouts, custom CSS variables, and modern dashboard styling without heavy UI frameworks.

### Backend
* **Node.js (v22+):** Scalable asynchronous JavaScript runtime.
* **Express.js (v4.21):** Fast, minimalist REST API framework.
* **Mongoose (v8.9):** Elegant MongoDB Object Data Modeling (ODM).
* **bcryptjs:** Cryptographic password hashing with 10 salt rounds.
* **jsonwebtoken (JWT):** Stateless token-based user authentication.
* **cors:** Cross-Origin Resource Sharing configuration.
* **dotenv:** Secure environment variable management.

### Database
* **MongoDB Atlas:** Fully-managed multi-cloud database deployment (M0 Free Tier eligible).

---

## 6. Folder Structure

```text
Student Academic & Placement Hub/
│
├── client/                               # Frontend React + Vite Application
│   ├── src/
│   │   ├── components/                   # Reusable UI Components
│   │   │   ├── AcademicTable.jsx         # CRUD Table with Score Badges
│   │   │   ├── Layout.jsx                # Responsive Sidebar + Navbar Layout
│   │   │   ├── Navbar.jsx                # Header with Student Info Badge
│   │   │   ├── PlacementProgress.jsx     # Dynamic Progress Bar & Metrics
│   │   │   ├── ProtectedRoute.jsx        # JWT Route Authentication Guards
│   │   │   ├── Sidebar.jsx               # Navigation Sidebar with Active Highlighting
│   │   │   └── StatCard.jsx              # Reusable KPI Stat Metric Card
│   │   ├── pages/                        # Page Views
│   │   │   ├── Academics.jsx             # Academic Records CRUD Page
│   │   │   ├── Dashboard.jsx             # Dynamic Analytics Dashboard
│   │   │   ├── Login.jsx                 # Student Portal Login Page
│   │   │   ├── Placement.jsx             # Placement Prep Tracker Page
│   │   │   ├── Profile.jsx               # Student Profile & Details Page
│   │   │   └── Register.jsx              # Student Account Registration Page
│   │   ├── services/
│   │   │   └── api.js                    # Centralized Fetch API Client & Storage
│   │   ├── App.jsx                       # React Router Routes Definition
│   │   ├── index.css                     # Comprehensive Blue & White Design System
│   │   └── main.jsx                      # React Root Mounting Point
│   ├── index.html                        # HTML5 Entry Document
│   ├── vite.config.js                    # Vite Configuration File
│   ├── package.json                      # Client Dependencies & Scripts
│   ├── .env.example                      # Client Environment Variables Example
│   └── .gitignore                        # Git Exclusions for Client
│
├── server/                               # Backend Node.js + Express API
│   ├── config/
│   │   └── db.js                         # MongoDB Atlas Connection with Error Diagnostics
│   ├── controllers/
│   │   ├── academicController.js         # Academic CRUD Business Logic
│   │   ├── authController.js             # Student Register & Login Logic
│   │   ├── placementController.js        # Placement Tracker & Stats Logic
│   │   └── studentController.js          # Student Profile Logic
│   ├── middleware/
│   │   ├── authMiddleware.js             # JWT Bearer Token Validation
│   │   ├── errorMiddleware.js            # Centralized Error Response Handler
│   │   └── loggerMiddleware.js           # Custom HTTP Request Logger
│   ├── models/
│   │   ├── Academic.js                   # Academic Record Mongoose Schema
│   │   ├── Placement.js                  # Placement Topic Mongoose Schema
│   │   └── Student.js                    # Student User Mongoose Schema
│   ├── routes/
│   │   ├── academicRoutes.js             # /api/academics Routes
│   │   ├── authRoutes.js                 # /api/auth Routes
│   │   ├── placementRoutes.js            # /api/placement Routes
│   │   └── studentRoutes.js              # /api/students Routes
│   ├── server.js                         # Express Server Entry & Startup Script
│   ├── package.json                      # Server Dependencies & Scripts
│   ├── .env.example                      # Server Environment Variables Template
│   └── .gitignore                        # Git Exclusions for Server
│
├── README.md                             # Comprehensive Project Documentation
└── VIVA_PREPARATION.md                   # 29 In-depth Viva Voce Questions & Answers
```

---

## 7. MongoDB Atlas Setup Instructions

Follow these exact steps to configure your free MongoDB Atlas cloud database:

### Step 1: Create a Free MongoDB Atlas Account
1. Visit [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register).
2. Sign up with your college or personal Google account.

### Step 2: Deploy a Free Cluster (M0 Sandbox)
1. In the Atlas dashboard, click **"Create"** or **"Build a Database"**.
2. Select the **M0 Free** (Shared) deployment option (free forever, no credit card required).
3. Choose a cloud provider (AWS/Google Cloud) and pick the region closest to you (e.g., `ap-south-1` Mumbai).
4. Click **"Create Deployment"**.

### Step 3: Create a Database User
1. Navigate to **Security** -> **Database Access** in the left sidebar.
2. Click **"Add New Database User"**.
3. Choose **Password** Authentication:
   * **Username:** e.g., `studentAdmin`
   * **Password:** e.g., `StudentPass123` (choose a secure password).
   * *Tip:* Avoid special characters like `@`, `:`, `/`, or `%` in the password, or URL-encode them (e.g., `@` becomes `%40`).
4. Set Database User Privileges to **"Read and write to any database"**.
5. Click **"Add User"**.

### Step 4: Configure Network Access (IP Whitelist)
1. Navigate to **Security** -> **Network Access** in the left sidebar.
2. Click **"Add IP Address"**.
Restrict MongoDB Atlas Network Access to your trusted deployment or development IP addresses.
4. Click **"Confirm"**. Wait 30 seconds until the status changes from *Pending* to *Active*.

### Step 5: Obtain your Connection String
1. In the Atlas dashboard, navigate to **Deployment** -> **Database**.
2. Click the **"Connect"** button next to your cluster.
3. Select **"Drivers"** (under *Connect to your application*).
4. Select Driver: **Node.js**, Version: **5.5 or later**.
5. Copy the connection string format, which resembles:
   ```text
   mongodb+srv://studentAdmin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
6. Replace `<password>` with your actual database user password.
7. Append the database name `studentHub` before the `?` query string:
   ```text
   mongodb+srv://studentAdmin:<password>@cluster0.abcde.mongodb.net/studentHub?retryWrites=true&w=majority
   ```

---

## 8. Environment Variable Setup

### Backend Environment Configuration
In the `server` directory, create a `.env` file from `.env.example`:

```bash
# Inside the server directory:
copy .env.example .env
```

Edit `server/.env` with your actual MongoDB Atlas connection string and secret:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/studentHub?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
```

> **Security Note:** Never commit `server/.env` to Git or expose your password in public repositories. `server/.gitignore` automatically excludes `.env`.

### Frontend Environment Configuration
In the `client` directory, create a `.env` file (already preconfigured):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 9. Installation & Execution Instructions

Run the project locally on your Windows machine using two terminal windows.

### Terminal 1: Backend Server

```powershell
# 1. Navigate to the server folder
cd server

# 2. Install backend dependencies (if not already done)
npm install

# 3. Start the Express backend server
npm run dev
```

*When connected successfully, you will see:*
```text
Initiating MongoDB Atlas connection...
----------------------------------------------------
MongoDB Atlas Connected Successfully!
Cluster Host : cluster0-shard-00-00.abcde.mongodb.net
Database Name: studentHub
----------------------------------------------------
Server is running in development mode on port 5000
Backend API URL: http://localhost:5000/api
Allowed Client URL: http://localhost:5173
Ready to accept student requests.
```

### Terminal 2: Frontend Client

```powershell
# 1. Open a new terminal and navigate to the client folder
cd client

# 2. Install client dependencies (if not already done)
npm install

# 3. Start the Vite development server
npm run dev
```

*Terminal will display:*
```text
  VITE v6.1.0  ready in 280 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and navigate to **`http://localhost:5173`**.

---

## 10. Application URLs & Routes

| Path | Access Level | Description |
| :--- | :--- | :--- |
| `/login` | Public | Student portal login with email and password |
| `/register` | Public | Student account registration (initializes 10 placement topics) |
| `/dashboard` | Protected (JWT) | Academic performance KPI cards, placement readiness, recent subjects |
| `/academics` | Protected (JWT) | Complete CRUD table for semester subjects, marks, and attendance |
| `/placement` | Protected (JWT) | Placement tracker for 10 CS & technical topics with category filters |
| `/profile` | Protected (JWT) | Student profile viewer and semester/branch update |

---

## 11. Backend API Endpoints

### Authentication Routes (`/api/auth`)
* `POST /api/auth/register` — Registers student, hashes password with bcrypt, initializes 10 placement topics, and issues JWT.
* `POST /api/auth/login` — Authenticates credentials and sets an HttpOnly session cookie and returns the student profile.

### Student Profile Routes (`/api/students`)
* `GET /api/students/me` — Fetches current authenticated student details (excludes password hash).
* `PUT /api/students/me` — Updates student full name, branch, and semester.

### Academic Records CRUD Routes (`/api/academics`)
* `GET /api/academics` — Fetches all academic records for the authenticated student.
* `POST /api/academics` — Creates a new subject record with marks and attendance validations.
* `PUT /api/academics/:id` — Updates an existing subject record (verifies ownership).
* `DELETE /api/academics/:id` — Deletes a subject record (verifies ownership).

### Placement Preparation Routes (`/api/placement`)
* `GET /api/placement` — Retrieves the 10 placement topics and dynamically computed statistics.
* `PUT /api/placement/:id` — Updates topic status (`Not Started`, `In Progress`, `Completed`).

---

## 12. Database Models (Mongoose Schemas)

### Student Schema (`server/models/Student.js`)
* `name`: String, required
* `email`: String, required, unique, lowercase
* `password`: String, required, hashed with bcrypt (min length 6)
* `branch`: String, required
* `semester`: Number, required (range: 1 - 8)
* `createdAt`: Date, default `Date.now`

### Academic Schema (`server/models/Academic.js`)
* `studentId`: ObjectId, ref `'Student'`, required, indexed
* `subjectName`: String, required
* `subjectCode`: String, required, uppercase
* `marksObtained`: Number, required, $\ge 0$
* `maxMarks`: Number, required, $> 0$, $\ge \text{marksObtained}$
* `attendance`: Number, required (range: $0\% - 100\%$)
* `createdAt`: Date, default `Date.now`

### Placement Schema (`server/models/Placement.js`)
* `studentId`: ObjectId, ref `'Student'`, required, indexed
* `topicName`: String, required
* `category`: String, required (`Core CS`, `Web Development`, `Programming`, `Database`, `General`)
* `status`: String, default `"Not Started"`, enum: `['Not Started', 'In Progress', 'Completed']`
* Compound Index: `{ studentId: 1, topicName: 1 }` (unique to prevent duplicate topic assignments)

#### Predefined Placement Topics Initialized on Registration:
1. Data Structures and Algorithms (`Core CS`)
2. DBMS (`Core CS`)
3. Operating Systems (`Core CS`)
4. Computer Networks (`Core CS`)
5. Object-Oriented Programming (`Programming`)
6. Aptitude (`General`)
7. HTML, CSS and JavaScript (`Web Development`)
8. React.js (`Web Development`)
9. Node.js and Express.js (`Web Development`)
10. MongoDB (`Database`)

---

## 13. Application Flow Walkthroughs

### Registration & Login Flow
```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant React as React Frontend (Vite)
    participant Express as Express Backend
    participant Atlas as MongoDB Atlas Cloud

    Student->>React: Enters Name, Email, Password, Branch, Sem
    React->>Express: POST /api/auth/register
    Express->>Atlas: Check if email already exists
    Express->>Express: Hash password using bcrypt (10 rounds)
    Express->>Atlas: Insert Student document
    Express->>Atlas: Insert 10 Default Placement Topics
    Express->>Express: Sign JWT Token with studentId & JWT_SECRET
    Express-->>React: Return { success: true, token, student }
    React->>React: Store session in HttpOnly cookie
    React-->>Student: Redirect to /dashboard
```

### Academic Records CRUD Flow
1. **Create:** Student clicks "Add New Subject", enters subject details. Client validates that marks obtained do not exceed max marks and attendance is between $0\%$ and $100\%$. Express creates a document linked to `req.studentId`.
2. **Read:** On page load or dashboard visit, `GET /api/academics` queries `{ studentId: req.studentId }`.
3. **Update:** Clicking the pencil icon loads existing values into the modal. Submitting sends `PUT /api/academics/:id`. Server verifies ownership before updating.
4. **Delete:** Clicking the trash icon prompts confirmation. `DELETE /api/academics/:id` removes the document from Atlas and refreshes state.

---

## 14. Troubleshooting Common Errors

### 1. `DATABASE CONNECTION ERROR: MONGO_URI is missing from your environment variables.`
* **Cause:** The `server/.env` file has not been created or does not contain `MONGO_URI`.
* **Fix:** Copy `server/.env.example` to `server/.env` and paste your actual Atlas connection string.

### 2. `MongoDB Atlas Connection Failed! querySrv ENOTFOUND` or `MongooseServerSelectionError`
* **Cause 1:** Invalid cluster host address in connection string.
* **Cause 2:** Network access has not been whitelisted in MongoDB Atlas.
Restrict MongoDB Atlas Network Access to your trusted deployment or development IP addresses.

### 3. `MongoServerError: bad auth : Authentication failed`
* **Cause:** Incorrect database username or password in `MONGO_URI`.
* **Fix:** Verify the username and password in **Database Access**. If your password contains characters like `@` or `#`, encode them (e.g., `@` becomes `%40`) or reset the password to simple alphanumeric characters.

### 4. `CORS Policy Error: Response to preflight request doesn't pass access control check`
* **Cause:** Frontend port does not match `CLIENT_URL` in `server/.env`.
* **Fix:** Ensure `CLIENT_URL=http://localhost:5173` in `server/.env`.

---

## 15. College Viva Voce Ready
For comprehensive preparation for your external examiner viva voce, review **`VIVA_PREPARATION.md`** included in this repository. It contains 29 detailed questions and concise answers tailored specifically to this project's code and architecture.


## Security configuration

See [SECURITY_SETUP.md](SECURITY_SETUP.md) for required configuration and migration steps. Register a student account instead of using published demo credentials. The administrator is provisioned only using configured server-side environment variables.
