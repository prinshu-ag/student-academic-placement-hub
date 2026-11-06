const mongoose = require('mongoose');

const DEFAULT_PLACEMENT_TOPICS = [
  { topicName: 'Data Structures and Algorithms', category: 'Core CS' },
  { topicName: 'DBMS', category: 'Core CS' },
  { topicName: 'Operating Systems', category: 'Core CS' },
  { topicName: 'Computer Networks', category: 'Core CS' },
  { topicName: 'Object-Oriented Programming', category: 'Programming' },
  { topicName: 'Aptitude', category: 'General' },
  { topicName: 'HTML, CSS and JavaScript', category: 'Web Development' },
  { topicName: 'React.js', category: 'Web Development' },
  { topicName: 'Node.js and Express.js', category: 'Web Development' },
  { topicName: 'MongoDB', category: 'Database' },
];

const placementSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: [true, 'Student ID reference is required'],
    index: true,
  },
  topicName: {
    type: String,
    required: [true, 'Topic name is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Completed'],
    default: 'Not Started',
  },
});

// Ensure a student does not get duplicate topic entries
placementSchema.index({ studentId: 1, topicName: 1 }, { unique: true });

const Placement = mongoose.model('Placement', placementSchema);

module.exports = {
  Placement,
  DEFAULT_PLACEMENT_TOPICS,
};
