const Academic = require('../models/Academic');

// @desc    Get all academic records for logged-in student
// @route   GET /api/academics
// @access  Private
const getAcademics = async (req, res, next) => {
  try {
    const records = await Academic.find({ studentId: req.studentId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new academic record
// @route   POST /api/academics
// @access  Private
const createAcademic = async (req, res, next) => {
  try {
    const { subjectName, subjectCode, marksObtained, maxMarks, attendance } = req.body;

    // 1. Validation for missing fields
    if (
      !subjectName ||
      !subjectCode ||
      marksObtained === undefined ||
      maxMarks === undefined ||
      attendance === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: subjectName, subjectCode, marksObtained, maxMarks, attendance.',
      });
    }

    const numMarks = Number(marksObtained);
    const numMax = Number(maxMarks);
    const numAttendance = Number(attendance);

    // 2. Numerical validations
    if (isNaN(numMarks) || isNaN(numMax) || isNaN(numAttendance)) {
      return res.status(400).json({
        success: false,
        message: 'Marks obtained, max marks, and attendance must be valid numbers.',
      });
    }

    if (numMarks < 0) {
      return res.status(400).json({
        success: false,
        message: 'Marks obtained cannot be negative.',
      });
    }

    if (numMax <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Maximum marks must be greater than zero.',
      });
    }

    if (numMarks > numMax) {
      return res.status(400).json({
        success: false,
        message: 'Marks obtained cannot exceed maximum marks.',
      });
    }

    if (numAttendance < 0 || numAttendance > 100) {
      return res.status(400).json({
        success: false,
        message: 'Attendance percentage must be between 0 and 100.',
      });
    }

    // 3. Create document associated with authenticated studentId
    const record = await Academic.create({
      studentId: req.studentId,
      subjectName: subjectName.trim(),
      subjectCode: subjectCode.trim().toUpperCase(),
      marksObtained: numMarks,
      maxMarks: numMax,
      attendance: numAttendance,
    });

    res.status(201).json({
      success: true,
      message: 'Academic record added successfully!',
      record,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an academic record
// @route   PUT /api/academics/:id
// @access  Private
const updateAcademic = async (req, res, next) => {
  try {
    const { subjectName, subjectCode, marksObtained, maxMarks, attendance } = req.body;

    // Validate inputs
    if (
      !subjectName ||
      !subjectCode ||
      marksObtained === undefined ||
      maxMarks === undefined ||
      attendance === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required for update.',
      });
    }

    const numMarks = Number(marksObtained);
    const numMax = Number(maxMarks);
    const numAttendance = Number(attendance);

    if (numMarks < 0) {
      return res.status(400).json({
        success: false,
        message: 'Marks obtained cannot be negative.',
      });
    }

    if (numMax <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Maximum marks must be greater than zero.',
      });
    }

    if (numMarks > numMax) {
      return res.status(400).json({
        success: false,
        message: 'Marks obtained cannot exceed maximum marks.',
      });
    }

    if (numAttendance < 0 || numAttendance > 100) {
      return res.status(400).json({
        success: false,
        message: 'Attendance percentage must be between 0 and 100.',
      });
    }

    // Find record ensuring it belongs to the authenticated student
    const record = await Academic.findOne({
      _id: req.params.id,
      studentId: req.studentId,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Academic record not found or unauthorized access.',
      });
    }

    record.subjectName = subjectName.trim();
    record.subjectCode = subjectCode.trim().toUpperCase();
    record.marksObtained = numMarks;
    record.maxMarks = numMax;
    record.attendance = numAttendance;

    const updatedRecord = await record.save();

    res.status(200).json({
      success: true,
      message: 'Academic record updated successfully!',
      record: updatedRecord,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an academic record
// @route   DELETE /api/academics/:id
// @access  Private
const deleteAcademic = async (req, res, next) => {
  try {
    // Delete only if it belongs to authenticated student
    const record = await Academic.findOneAndDelete({
      _id: req.params.id,
      studentId: req.studentId,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Academic record not found or unauthorized access.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Academic record deleted successfully!',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAcademics,
  createAcademic,
  updateAcademic,
  deleteAcademic,
};
