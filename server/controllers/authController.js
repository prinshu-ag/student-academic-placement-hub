const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { Placement, DEFAULT_PLACEMENT_TOPICS } = require('../models/Placement');

// Helper to generate JWT including role
const generateToken = (studentId, role = 'student') => {
  return jwt.sign({ studentId, role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// Seed default Admin / TPO account if not already in MongoDB Atlas
const seedAdminAccount = async () => {
  try {
    const adminEmail = 'admin@college.edu';
    const existingAdmin = await Student.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('AdminPassword123', 10);
      await Student.create({
        name: 'Dr. R. K. Sharma (TPO Head)',
        email: adminEmail,
        password: hashedPassword,
        branch: 'Placement & Academic Cell',
        semester: 8,
        role: 'admin',
      });
      console.log('Default College Admin account initialized: admin@college.edu / AdminPassword123');
    }
  } catch (err) {
    console.error('Admin seeding notice:', err.message);
  }
};

// @desc    Register a new student & initialize placement topics
// @route   POST /api/auth/register
// @access  Public
const registerStudent = async (req, res, next) => {
  try {
    const { name, email, password, branch, semester } = req.body;

    // 1. Validate required fields
    if (!name || !email || !password || !branch || semester === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, password, branch, semester.',
      });
    }

    // 2. Validate password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    // 3. Check for existing student
    const existingStudent = await Student.findOne({ email: email.toLowerCase() });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // 4. Hash password with bcrypt
    const saltRounds = 10;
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
    const token = generateToken(student._id, student.role);

    // 8. Return response without password hash
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully!',
      token,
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
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    // 2. Find student by email
    const student = await Student.findOne({ email: email.toLowerCase().trim() });
    if (!student) {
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
    const token = generateToken(student._id, student.role || 'student');

    // 5. Return student details and token
    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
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
};
