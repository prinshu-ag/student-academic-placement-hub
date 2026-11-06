const Student = require('../models/Student');

// @desc    Get current logged in student profile
// @route   GET /api/students/me
// @access  Private
const getStudentProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.studentId).select('-password');
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found.',
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update current logged in student profile (name, branch, semester)
// @route   PUT /api/students/me
// @access  Private
const updateStudentProfile = async (req, res, next) => {
  try {
    const { name, branch, semester } = req.body;

    // Validate inputs
    if (!name || !branch || semester === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Name, branch, and semester are required fields.',
      });
    }

    const parsedSemester = Number(semester);
    if (isNaN(parsedSemester) || parsedSemester < 1 || parsedSemester > 8) {
      return res.status(400).json({
        success: false,
        message: 'Semester must be a valid number between 1 and 8.',
      });
    }

    // Update only allowed fields (email remains unchanged/read-only)
    const updatedStudent = await Student.findByIdAndUpdate(
      req.studentId,
      {
        name: name.trim(),
        branch: branch.trim(),
        semester: parsedSemester,
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      student: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudentProfile,
  updateStudentProfile,
};
