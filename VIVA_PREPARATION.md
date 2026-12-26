# Viva Preparation Guide: Student Academic & Placement Hub
**MERN Stack Lab Practical Examination & Viva Voce**  
**Target Audience:** B.Tech Information Technology / Computer Science Students

---

### 1. What is Student Academic & Placement Hub?
**Student Academic & Placement Hub** is a centralized full-stack web application built using the MERN stack (MongoDB Atlas, Express.js, React.js, Node.js). It provides engineering students with an intuitive single-window dashboard to manage their semester subject marks, monitor their minimum 75% attendance criteria, and systematically track their placement preparation across 10 core computer science and technical topics.

---

### 2. What problem does this project solve?
College students typically manage their internal assessment marks, semester subject results, and attendance records on scattered spreadsheets or paper notebooks, while simultaneously keeping placement preparation checklists elsewhere. This project unifies both needs into a secure web portal with real-time statistics, progress visualization, and cloud-persisted storage.

---

### 3. Why did you choose the MERN stack?
* **Single Language (JavaScript):** JavaScript is used across both client (React) and server (Node.js/Express), allowing uniform syntax, shared data formats (JSON), and faster full-stack development.
* **Component-Based Architecture (React):** Makes the user interface modular, reactive, and reusable.
* **Non-blocking Asynchronous I/O (Node.js):** Efficiently handles concurrent API requests with high throughput.
* **Flexible Schema with Cloud Scalability (MongoDB Atlas):** Document-oriented JSON-like BSON records map naturally to JavaScript objects without rigid relational table migrations.

---

### 4. What is React?
React is an open-source, component-based JavaScript library developed by Meta for building dynamic and interactive single-page user interfaces (SPAs). Instead of reloading the entire web page on each action, React uses a Virtual DOM to efficiently re-render only the components whose state or data has changed.

---

### 5. What are components and props?
* **Components:** Independent, reusable building blocks of the React UI. In this project, we built functional components such as `<Sidebar />`, `<Navbar />`, `<StatCard />`, `<AcademicTable />`, and `<PlacementProgress />`.
* **Props (Properties):** Read-only inputs passed from a parent component down to a child component to customize its rendering. For example, `<StatCard title="Average Marks %" value="84.5%" icon={GraduationCap} />` receives the title and numerical value as props.

---

### 6. What are useState and useEffect?
* **`useState`:** A React Hook that allows functional components to store and manage local state. For example:
  ```javascript
  const [academics, setAcademics] = useState([]);
  ```
  Updating `setAcademics` causes the table to re-render with the latest records.
* **`useEffect`:** A React Hook used to manage side effects, such as fetching data from our Express REST API when a component mounts:
  ```javascript
  useEffect(() => {
    fetchDashboardData();
  }, []); // Empty dependency array ensures it runs once on mount
  ```

---

### 7. What is React Router?
React Router (`react-router-dom` v6) enables client-side routing in single-page applications. It intercepts browser URL changes and swaps views (`/dashboard`, `/academics`, `/placement`, `/profile`, `/login`, `/register`) dynamically without causing full-page browser refreshes. It also provides `<ProtectedRoute />` components to block unauthorized users.

---

### 8. What is Node.js?
Node.js is an open-source, cross-platform JavaScript runtime built on Chrome's V8 JavaScript engine. It allows developers to run JavaScript outside the browser on the backend server. It operates on a single-threaded, event-driven, non-blocking I/O model, making it lightweight and highly scalable.

---

### 9. What is Express.js?
Express.js is a minimal, fast, and unopinionated web framework for Node.js. It simplifies building robust RESTful APIs by providing clean routing abstractions (`router.post`, `router.get`, `router.put`, `router.delete`), URL parameter parsing, and extensible middleware pipelines.

---

### 10. What is middleware?
Middleware functions are functions that execute sequentially during the request-response lifecycle between when the server receives an HTTP request and when it returns a response. A middleware has access to `req`, `res`, and the `next()` callback function. In our backend, we implemented:
1. `express.json()`: Parses incoming JSON payloads.
2. `cors()`: Configures allowed origins for cross-origin requests.
3. `authMiddleware`: Extracts, verifies JWT tokens, and attaches `req.studentId`.
4. `requestLogger`: Logs method, URL, and HTTP status code.
5. `errorHandler`: Centralized error handler returning uniform error JSON.

---

### 11. What is MongoDB Atlas?
MongoDB Atlas is a fully managed cloud database-as-a-service (DBaaS) provided by MongoDB. It runs on cloud providers (such as AWS, Google Cloud, or Azure), providing automated scaling, high availability, encrypted storage, and automated backups without needing to install, configure, or administer a local database server on localhost.

---

### 12. Why did you use MongoDB Atlas instead of a local MongoDB server?
* **Zero Local Installation:** The examiner or evaluator can run and review the project on any computer without needing MongoDB Community Server or MongoDB Compass installed locally.
* **Cloud Persistence:** Student academic marks and placement records are stored safely in the cloud, accessible from anywhere with internet connectivity.
* **Real-world Industry Standard:** Working with cloud-hosted connection strings, URI authentication, and network whitelisting represents actual production web development practices.

---

### 13. What is Mongoose?
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a structured schema-based solution to model application data, enforce type safety, perform validation, execute pre/post hooks, and simplify database queries using JavaScript promises and async/await syntax.

---

### 14. What is a schema?
A schema defines the blueprint and shape of documents within a MongoDB collection. It specifies the field names, data types, required constraints, default values, and custom validators. For example, our `Academic` schema requires `marksObtained` and `maxMarks` as numbers and validates that `marksObtained <= maxMarks`.

---

### 15. What is CRUD?
CRUD stands for the four foundational operations of persistent storage:
* **Create:** `POST /api/academics` (Inserts a new academic subject into MongoDB Atlas)
* **Read:** `GET /api/academics` (Retrieves all records belonging to the student)
* **Update:** `PUT /api/academics/:id` (Modifies marks or attendance for a subject)
* **Delete:** `DELETE /api/academics/:id` (Removes a subject document from Atlas)

---

### 16. What is bcrypt?
bcrypt (`bcryptjs`) is an adaptive cryptographic password-hashing library. It hashes passwords using a salt (random string) and multiple computational cost rounds (we used 10 salt rounds). This ensures passwords are never stored in plain text in MongoDB Atlas, safeguarding student accounts against rainbow table attacks and database breaches.

---

### 17. What is JWT authentication?
JSON Web Token (JWT) is a compact, URL-safe standard (RFC 7519) for transmitting claims securely between parties.
* When a student logs in successfully, the backend creates a signed token containing the payload `{ studentId: student._id }` using a secret key (`JWT_SECRET`) and an expiration time (e.g., one hour).
* The client stores this token and sends it in the HTTP header: `Authorization: Bearer <token>`.
* The server verifies the token signature on each protected request without needing server-side session memory (stateless authentication).

---

### 18. What is an API?
An API (Application Programming Interface) is a set of standardized rules and protocols that allow different software components to communicate. Our Express backend exposes a REST API that consumes and emits JSON payloads over HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).

---

### 19. How does the frontend communicate with the backend?
The React frontend uses the modern JavaScript `fetch()` API through a centralized `services/api.js` abstraction. It sends HTTP requests to `http://localhost:5000/api` with `Content-Type: application/json` and the `Authorization: Bearer <token>` header, then receives JSON responses to update the React state.

---

### 20. How is a student registered?
1. The student submits their Full Name, Email, Password, Branch, and Semester on the `/register` page.
2. The backend validates required fields and checks if the email is already registered in Atlas.
3. The password is encrypted using `bcrypt.hash(password, 10)`.
4. A new student document is inserted into MongoDB Atlas.
5. The 10 predefined placement topics are automatically initialized for this student (`Placement.insertMany`). If this step fails, a rollback cleanup deletes the created student.
6. A JWT token is issued, and the student is immediately authenticated and redirected to their dashboard.

---

### 21. How does login work?
1. The student enters their email and password on `/login`.
2. The backend queries MongoDB Atlas for a student matching the normalized email.
3. `bcrypt.compare(password, student.password)` compares the entered plain-text password with the stored hash.
4. If verified, an encrypted JWT signed with `JWT_SECRET` is returned to the client.
5. The client receives an HttpOnly session cookie and redirects to the dashboard.

---

### 22. How are academic records saved?
1. The student clicks "Add New Subject" on the Academics page and fills in Subject Name, Code, Marks Obtained, Max Marks, and Attendance.
2. The client validates that marks are non-negative, max marks > 0, marks obtained $\le$ max marks, and attendance is between $0\%$ and $100\%$.
3. The Express controller verifies the JWT to extract `req.studentId`, then calls `Academic.create({ studentId: req.studentId, ... })`.
4. The record is permanently saved in the MongoDB Atlas `academics` collection.

---

### 23. How is placement progress calculated?
1. The student is assigned 10 predefined topics across Core CS, Web Development, Programming, Database, and General Aptitude.
2. When the student changes a topic's status from "Not Started" to "In Progress" or "Completed", a `PUT /api/placement/:id` request updates MongoDB Atlas.
3. The completion percentage is dynamically computed as:
   $$\text{Progress \%} = \text{round}\left(\frac{\text{Completed Topics}}{\text{Total Topics}} \times 100\right)$$
4. Both the progress bar and the numeric counters instantly update.

---

### 24. How does the dashboard retrieve its statistics?
The Dashboard makes concurrent API calls (`Promise.all`) to:
* `GET /api/students/me`: retrieves student name, branch, semester.
* `GET /api/academics`: retrieves all subjects; computes average marks percentage and average attendance percentage dynamically using `reduce()`.
* `GET /api/placement`: retrieves total topics, completed topics count, and syllabus coverage percentage.
No statistics are hardcoded; all cards and tables react live to database changes.

---

### 25. What is the purpose of environment variables?
Environment variables keep sensitive configuration data (such as `PORT`, `MONGO_URI` containing database credentials, and `JWT_SECRET`) outside the source code repository. They prevent accidental exposure of secrets in version control (Git) and allow different configurations between development and production environments.

---

### 26. What is CORS?
CORS (Cross-Origin Resource Sharing) is a browser security mechanism that blocks web applications running at one origin (`http://localhost:5173`) from making requests to a different origin (`http://localhost:5000`) unless explicitly permitted. We use the `cors` middleware in Express to allow requests from our Vite frontend origin.

---

### 27. How does the application prevent one student from accessing another student's data?
* **Student ID Binding:** The client does not dictate the user identity in request bodies; instead, the backend extracts the verified `req.studentId` directly from the cryptographically validated JWT.
* **Query Isolation:** All database queries strictly filter by student ID:
  ```javascript
  Academic.findOne({ _id: req.params.id, studentId: req.studentId });
  ```
* **Role-Based Access Control (RBAC):** We implemented an `adminMiddleware` guard. Standard students are blocked with `403 Forbidden` if they attempt to access `/api/admin/*` endpoints, while verified administrators (`role: 'admin'`) have authorized oversight to inspect batch directories.

---

### 28. How does the TPO / Faculty Admin Panel work?
The application features a dedicated **Training & Placement Officer (TPO) Admin Portal**:
* **Macro Analytics:** Calculates college-wide metrics (Total registered students, batch average marks %, batch average attendance %, and batch placement readiness %).
* **Attendance Defaulters Alert:** Identifies and filters students whose attendance is below the mandatory 75% threshold across their semester courses.
* **Placement Recruitment Shortlisting:** Allows the TPO to filter candidate batches based on readiness cutoffs (e.g., $\ge 70\%$) for upcoming company recruitment drives.
* **Individual Student Dossier:** Allows TPO/Admin to inspect any student's individual semester marks sheet and their 10 computer science preparation topic statuses.

---

### 29. What are the limitations and future improvements?
* **Current Limitations:** Email addresses are fixed post-registration for identity immutability. JWTs are stored in HttpOnly cookies with Secure enabled in production.
* **Future Improvements:**
  1. **Resume & Certificate Uploader:** Allow students to upload PDF resumes and course completion certificates using Cloudinary or AWS S3.
  2. **Automated CGPA Calculator:** Convert subject percentage marks into university grade points (10-point scale) automatically.
  3. **Mock Assessment & Quiz Module:** Integrate MCQs for each placement topic to evaluate topic readiness automatically before campus interviews.


## Security configuration

See [SECURITY_SETUP.md](SECURITY_SETUP.md) for required configuration and migration steps. Register a student account instead of using published demo credentials. The administrator is provisioned only using configured server-side environment variables.
