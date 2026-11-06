const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    // 1. Check for Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No authentication token provided.',
      });
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Token missing from authorization header.',
      });
    }

    // 3. Verify token with JWT_SECRET
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('FATAL: JWT_SECRET environment variable is missing.');
      return res.status(500).json({
        success: false,
        message: 'Server configuration error: JWT_SECRET not configured.',
      });
    }

    const decoded = jwt.verify(token, secret);

    // 4. Attach studentId and role to request object
    req.studentId = decoded.studentId;
    req.userRole = decoded.role || 'student';

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Session expired. Please log in again.',
      });
    }
    return res.status(401).json({
      success: false,
      message: 'Invalid or malformed authentication token.',
    });
  }
};

// Admin Authorization Guard Middleware
const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access forbidden: Administrator / TPO privileges required.',
    });
  }
  next();
};

authMiddleware.authMiddleware = authMiddleware;
authMiddleware.adminMiddleware = adminMiddleware;

module.exports = authMiddleware;
