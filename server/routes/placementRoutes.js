const express = require('express');
const router = express.Router();
const {
  getPlacementTopics,
  updatePlacementStatus,
} = require('../controllers/placementController');
const authMiddleware = require('../middleware/authMiddleware');

// All placement routes require JWT authentication
router.use(authMiddleware);

router.get('/', getPlacementTopics);
router.put('/:id', updatePlacementStatus);

module.exports = router;
