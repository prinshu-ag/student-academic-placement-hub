const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { readSession } = require('./security');

const authMiddleware = async (req, res, next) => {
  const token = readSession(req);
  if (!token) return res.status(401).json({ success: false, message: 'Authentication required.' });
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired session.' });
  }
  try {
    // Check current permissions rather than trusting an outdated role claim.
    const student = await Student.findById(decoded.studentId).select('role email');
    if (!student || (student.role === 'admin' && (!process.env.ADMIN_PASSWORD ||
      student.email !== process.env.ADMIN_EMAIL?.trim().toLowerCase()))) {
      return res.status(401).json({ success: false, message: 'Session no longer authorized.' });
    }
    req.studentId = student._id;
    req.userRole = student.role;
    next();
  } catch (err) { next(err); }
};
const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'admin') return res.status(403).json({ success: false, message: 'Administrator privileges required.' });
  next();
};
authMiddleware.authMiddleware = authMiddleware;
authMiddleware.adminMiddleware = adminMiddleware;
module.exports = authMiddleware;
