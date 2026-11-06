const express = require('express');
const router = express.Router();
const {
  getAcademics,
  createAcademic,
  updateAcademic,
  deleteAcademic,
} = require('../controllers/academicController');
const authMiddleware = require('../middleware/authMiddleware');

// All academic CRUD routes require JWT authentication
router.use(authMiddleware);

router.route('/')
  .get(getAcademics)
  .post(createAcademic);

router.route('/:id')
  .put(updateAcademic)
  .delete(deleteAcademic);

module.exports = router;
