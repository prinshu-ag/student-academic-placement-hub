const express = require('express');
const router = express.Router();
const {
  getAdminOverview,
  getAdminStudentsList,
  getStudentDetailReport,
  deleteStudentAccount,
} = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// All admin routes require JWT and Admin role
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/overview', getAdminOverview);
router.get('/students', getAdminStudentsList);
router.get('/students/:id', getStudentDetailReport);
router.delete('/students/:id', deleteStudentAccount);

module.exports = router;
