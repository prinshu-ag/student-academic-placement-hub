# 🚀 HOW TO RUN THIS PROJECT
### Student Academic & Placement Hub (MERN Stack with MongoDB Atlas)

---

## ⚡ Quick Start (TL;DR)

Open **two separate PowerShell terminals** on your Windows computer:

### Terminal 1: Backend Server
```powershell
cd "c:\Users\91894\OneDrive\Documents\Student Academic & Placement Hub\server"
npm run dev
```
*Expected Output:*
```text
MongoDB Atlas Connected Successfully!
Server is running in development mode on port 5000
Backend API URL: http://localhost:5000/api
```

---

### Terminal 2: Frontend Client
```powershell
cd "c:\Users\91894\OneDrive\Documents\Student Academic & Placement Hub\client"
npm run dev
```
*Expected Output:*
```text
  VITE v6.1.0  ready in 670 ms

  ➜  Local:   http://localhost:5173/
```

---

### Open in Browser:
Go to: 👉 **`http://localhost:5173`**

---

## 🔑 Demo Login Accounts

The project includes pre-configured accounts in MongoDB Atlas for quick viva demonstrations. On the Login page (`http://localhost:5173/login`), use the **one-click fill buttons**:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **👨‍🎓 Student** | `priyanshu.it@college.edu` | your registered password | Student Dashboard, Academics CRUD, 10 Placement Topics, Profile |
| **🛡️ TPO Admin** | `admin@college.edu` | your configured administrator password | College-wide Analytics, Student Directory, Attendance Defaulters, Placement Shortlist |

*(You can also click **"Register here"** to create a brand-new student account).*

---

## 📋 Step-by-Step Viva Demonstration Checklist

### 1. Demonstrate Student Portal
1. Login with **Student Credentials** (`priyanshu.it@college.edu` / your registered password).
2. **Dashboard:** Show the live KPI cards (Total Subjects, Average Marks %, Average Attendance %, Placement Syllabus Progress).
3. **Academic Records (`/academics`):**
   * Click **"+ Add New Subject"** and enter a subject (e.g. *Database Management Systems*, Code: *IT502*, Marks: *85/100*, Attendance: *90%*).
   * Notice that the subject is saved in cloud **MongoDB Atlas** immediately.
   * Click the **Pencil icon** to edit marks.
   * Click the **Trash icon** to delete a record.
   * Point out the **attendance warning badge** if attendance is below 75%.
4. **Placement Tracker (`/placement`):**
   * Show the 10 core computer science topics (DSA, DBMS, OS, Networks, OOP, React, Node, etc.).
   * Change status of any topic from *Not Started* to *Completed*.
   * Watch the **Placement Readiness Progress Bar** dynamically increase in real-time.
5. **Profile (`/profile`):**
   * Show that email is read-only (unique student identifier).
   * Update Semester or Name, and watch the Dashboard welcome greeting update.

---

### 2. Demonstrate TPO / Faculty Admin Portal
1. Click **Logout** at the bottom of the sidebar.
2. Login with **Admin Credentials** (`admin@college.edu` / your configured administrator password).
3. **TPO Overview (`/admin/dashboard`):**
   * Show batch analytics (Total Students, Batch Average Marks %, Batch Attendance %, Syllabus Coverage).
   * Show the **Attendance Defaulters Card** (< 75% attendance).
   * Show the **Placement-Ready Candidates Card** (&ge; 70% readiness).
4. **Student Directory (`/admin/students`):**
   * Use the **Search bar** to find students by name or email.
   * Filter by **Branch** (Information Technology, CSE, etc.).
   * Click the **Eye icon (👁️)** on any student to open their **Full Dossier** (displays all their semester marks + all 10 placement topic statuses).
5. **Recruitment Shortlist (`/admin/placement-ready`):**
   * Change the cutoff selector (&ge; 50%, &ge; 70%, &ge; 90%).
   * Show the ranked list of students eligible for upcoming campus placement drives.

---

### 3. Demonstrate Automated Tests
In Terminal 1 (or any terminal in the `server` folder), run:
```powershell
cd "c:\Users\91894\OneDrive\Documents\Student Academic & Placement Hub\server"
npm test
```
*Expected Output:*
```text
TEST SUMMARY: 17/17 TESTS PASSED
```
*(Tests bcrypt password encryption, JWT generation & verification, 10 placement topics initialization, marks validation, and role-based permissions).*

---

## 🛠️ Environment Variables Reference

The configuration is already stored in `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/studentHub?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
```

And in `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## ❓ Troubleshooting

| Issue | Solution |
| :--- | :--- |
| **Port 5000 already in use** | A previous Node process is running. Open Task Manager and end Node.js tasks, or restart your terminal. |
Restrict MongoDB Atlas Network Access to your trusted deployment or development IP addresses.
| **Frontend displays network error** | Make sure Terminal 1 (backend) is running on port 5000 before making requests from the frontend. |


## Security configuration

See [SECURITY_SETUP.md](SECURITY_SETUP.md) for required configuration and migration steps. Register a student account instead of using published demo credentials. The administrator is provisioned only using configured server-side environment variables.
