const express = require('express');
const router = express.Router();
const {
  getStudentProfile,
  updateStudentProfile,
} = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');

// Protected profile routes
router.use(authMiddleware);

router.get('/me', getStudentProfile);
router.put('/me', updateStudentProfile);

module.exports = router;
