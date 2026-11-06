const { Placement, DEFAULT_PLACEMENT_TOPICS } = require('../models/Placement');

// @desc    Get all placement preparation topics for logged-in student
// @route   GET /api/placement
// @access  Private
const getPlacementTopics = async (req, res, next) => {
  try {
    let topics = await Placement.find({ studentId: req.studentId }).sort({ _id: 1 });

    // Fallback self-healing: if student has no topics yet, initialize them
    if (topics.length === 0) {
      const initialTopics = DEFAULT_PLACEMENT_TOPICS.map((topic) => ({
        studentId: req.studentId,
        topicName: topic.topicName,
        category: topic.category,
        status: 'Not Started',
      }));
      await Placement.insertMany(initialTopics);
      topics = await Placement.find({ studentId: req.studentId }).sort({ _id: 1 });
    }

    const totalTopics = topics.length;
    const completedTopics = topics.filter((t) => t.status === 'Completed').length;
    const inProgressTopics = topics.filter((t) => t.status === 'In Progress').length;
    const notStartedTopics = topics.filter((t) => t.status === 'Not Started').length;
    const progressPercentage =
      totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalTopics,
        completedTopics,
        inProgressTopics,
        notStartedTopics,
        progressPercentage,
      },
      topics,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update placement topic status
// @route   PUT /api/placement/:id
// @access  Private
const updatePlacementStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ['Not Started', 'In Progress', 'Completed'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: "Not Started", "In Progress", or "Completed".',
      });
    }

    // Ensure topic belongs to the authenticated student
    const topic = await Placement.findOne({
      _id: req.params.id,
      studentId: req.studentId,
    });

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'Placement topic not found or unauthorized access.',
      });
    }

    topic.status = status;
    const updatedTopic = await topic.save();

    res.status(200).json({
      success: true,
      message: 'Topic status updated successfully!',
      topic: updatedTopic,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPlacementTopics,
  updatePlacementStatus,
};
