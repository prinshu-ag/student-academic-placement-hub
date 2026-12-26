const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { Placement, DEFAULT_PLACEMENT_TOPICS } = require('../models/Placement');
const { issueSession, clearSession } = require('../middleware/security');

// Helper to generate JWT including role
const generateToken = (studentId, role = 'student') => {
  return jwt.sign({ studentId, role }, process.env.JWT_SECRET, {
    expiresIn: '1h', algorithm: 'HS256',
  });
};

// Provision only an explicitly configured administrator. No built-in credentials.
const seedAdminAccount = async () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email && !password) return;
  if (!email || !password || password.length < 16 || Buffer.byteLength(password) > 72) {
    throw new Error('Configure ADMIN_EMAIL and ADMIN_PASSWORD (16+ characters, at most 72 bytes).');
  }
  const existing = await Student.findOne({ email });
  if (existing && existing.role !== 'admin') {
    throw new Error('Configured administrator email belongs to a student; choose another email.');
  }
  if (existing) {
    if (!(await bcrypt.compare(password, existing.password))) {
      existing.password = await bcrypt.hash(password, 12);
      await existing.save();
    }
  } else {
    await Student.create({
      name: 'College Administrator', email, password: await bcrypt.hash(password, 12),
      branch: 'Placement & Academic Cell', semester: 8, role: 'admin',
    });
  }
};

const publicStudent = (student) => ({
  id: student._id, name: student.name, email: student.email, branch: student.branch,
  semester: student.semester, role: student.role || 'student', createdAt: student.createdAt,
});

const getSession = async (req, res, next) => {
  try {
    const student = await Student.findById(req.studentId);
    if (!student) return res.status(401).json({ success: false, message: 'Session expired.' });
    res.json({ success: true, student: publicStudent(student) });
  } catch (err) { next(err); }
};
const logoutStudent = (req, res) => {
  clearSession(res);
  res.json({ success: true });
};

// @desc    Register a new student & initialize placement topics
// @route   POST /api/auth/register
// @access  Public
const registerStudent = async (req, res, next) => {
  try {
    const { name, email, password, branch, semester } = req.body;

    // 1. Validate required fields
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || typeof branch !== 'string' || !name.trim() || !email.trim() || !branch.trim() || semester === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, password, branch, semester.',
      });
    }

    // 2. Validate password length
    if (password.length < 12 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({
        success: false,
        message: 'Password must have at least 12 characters and at most 72 UTF-8 bytes.',
      });
    }

    // 3. Check for existing student
    const normalizedEmail = email.toLowerCase().trim();
    if (normalizedEmail === process.env.ADMIN_EMAIL?.trim().toLowerCase()) {
      return res.status(400).json({ success: false, message: 'This email cannot be registered.' });
    }
    const existingStudent = await Student.findOne({ email: normalizedEmail });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // 4. Hash password with bcrypt
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 5. Create student in MongoDB Atlas
    const student = await Student.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      branch: branch.trim(),
      semester: Number(semester),
      role: 'student',
    });

    // 6. Initialize default placement topics for this student
    try {
      const initialTopics = DEFAULT_PLACEMENT_TOPICS.map((topic) => ({
        studentId: student._id,
        topicName: topic.topicName,
        category: topic.category,
        status: 'Not Started',
      }));

      await Placement.insertMany(initialTopics);
    } catch (topicError) {
      // Rollback: delete created student if placement initialization fails
      await Student.findByIdAndDelete(student._id);
      throw new Error(`Failed to initialize placement topics: ${topicError.message}`);
    }

    // 7. Generate JWT token
    issueSession(res, generateToken(student._id, student.role));

    // 8. Return response without password hash
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully!',
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch,
        semester: student.semester,
        role: student.role,
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate student & generate JWT token
// @route   POST /api/auth/login
// @access  Public
const loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Validate inputs
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password || Buffer.byteLength(password) > 72) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    // 2. Find student by email
    const student = await Student.findOne({ email: email.toLowerCase().trim() });
    if (!student || (student.role === 'admin' && (!process.env.ADMIN_PASSWORD || student.email !== process.env.ADMIN_EMAIL?.trim().toLowerCase()))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // 3. Compare password with bcrypt hash
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // 4. Generate JWT token with role
    issueSession(res, generateToken(student._id, student.role || 'student'));

    // 5. Return student details and token
    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch,
        semester: student.semester,
        role: student.role || 'student',
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  seedAdminAccount,
  getSession,
  logoutStudent,
};
