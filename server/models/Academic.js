const mongoose = require('mongoose');

const academicSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: [true, 'Student ID reference is required'],
    index: true,
  },
  subjectName: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true,
  },
  subjectCode: {
    type: String,
    required: [true, 'Subject code is required'],
    trim: true,
    uppercase: true,
  },
  marksObtained: {
    type: Number,
    required: [true, 'Marks obtained is required'],
    min: [0, 'Marks obtained cannot be negative'],
    validate: {
      validator: function (value) {
        // Only validate if maxMarks is defined on the document
        if (typeof this.maxMarks === 'number' && this.maxMarks > 0) {
          return value <= this.maxMarks;
        }
        return true;
      },
      message: 'Marks obtained cannot exceed maximum marks',
    },
  },
  maxMarks: {
    type: Number,
    required: [true, 'Maximum marks is required'],
    min: [1, 'Maximum marks must be greater than zero'],
  },
  attendance: {
    type: Number,
    required: [true, 'Attendance percentage is required'],
    min: [0, 'Attendance cannot be less than 0%'],
    max: [100, 'Attendance cannot exceed 100%'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Academic', academicSchema);
