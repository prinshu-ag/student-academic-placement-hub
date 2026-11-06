const Student = require('../models/Student');
const Academic = require('../models/Academic');
const { Placement } = require('../models/Placement');

// @desc    Get macro batch statistics & analytics for TPO / Admin
// @route   GET /api/admin/overview
// @access  Private (Admin Only)
const getAdminOverview = async (req, res, next) => {
  try {
    const students = await Student.find({ role: { $ne: 'admin' } }).select('-password');
    const studentIds = students.map((s) => s._id);

    const [allAcademics, allPlacements] = await Promise.all([
      Academic.find({ studentId: { $in: studentIds } }),
      Placement.find({ studentId: { $in: studentIds } }),
    ]);

    const totalStudents = students.length;
    const totalAcademicRecords = allAcademics.length;

    // Batch average marks %
    const batchAvgMarks =
      totalAcademicRecords > 0
        ? (
            allAcademics.reduce((sum, item) => sum + (item.marksObtained / item.maxMarks) * 100, 0) /
            totalAcademicRecords
          ).toFixed(1)
        : '0.0';

    // Batch average attendance %
    const batchAvgAttendance =
      totalAcademicRecords > 0
        ? (allAcademics.reduce((sum, item) => sum + item.attendance, 0) / totalAcademicRecords).toFixed(1)
        : '0.0';

    // Batch placement readiness
    const totalPlacementTopics = allPlacements.length;
    const completedPlacementTopics = allPlacements.filter((p) => p.status === 'Completed').length;
    const batchPlacementReadiness =
      totalPlacementTopics > 0
        ? Math.round((completedPlacementTopics / totalPlacementTopics) * 100)
        : 0;

    // Per-student summary for flags (low attendance < 75% or placement ready >= 70%)
    let lowAttendanceCount = 0;
    let placementReadyCount = 0;

    students.forEach((student) => {
      const studentAcademics = allAcademics.filter(
        (a) => a.studentId.toString() === student._id.toString()
      );
      if (studentAcademics.length > 0) {
        const avgAtt =
          studentAcademics.reduce((sum, item) => sum + item.attendance, 0) / studentAcademics.length;
        if (avgAtt < 75) lowAttendanceCount++;
      }

      const studentPlacements = allPlacements.filter(
        (p) => p.studentId.toString() === student._id.toString()
      );
      if (studentPlacements.length > 0) {
        const completed = studentPlacements.filter((p) => p.status === 'Completed').length;
        const pct = Math.round((completed / studentPlacements.length) * 100);
        if (pct >= 70) placementReadyCount++;
      }
    });

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalAcademicRecords,
        batchAvgMarks: `${batchAvgMarks}%`,
        batchAvgAttendance: `${batchAvgAttendance}%`,
        batchPlacementReadiness: `${batchPlacementReadiness}%`,
        lowAttendanceCount,
        placementReadyCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get detailed list of all students with computed metrics
// @route   GET /api/admin/students
// @access  Private (Admin Only)
const getAdminStudentsList = async (req, res, next) => {
  try {
    const students = await Student.find({ role: { $ne: 'admin' } })
      .select('-password')
      .sort({ createdAt: -1 });

    const studentIds = students.map((s) => s._id);

    const [allAcademics, allPlacements] = await Promise.all([
      Academic.find({ studentId: { $in: studentIds } }),
      Placement.find({ studentId: { $in: studentIds } }),
    ]);

    const enrichedStudents = students.map((student) => {
      const studentAcademics = allAcademics.filter(
        (a) => a.studentId.toString() === student._id.toString()
      );
      const studentPlacements = allPlacements.filter(
        (p) => p.studentId.toString() === student._id.toString()
      );

      const totalSubjects = studentAcademics.length;
      const avgMarks =
        totalSubjects > 0
          ? (
              studentAcademics.reduce((sum, a) => sum + (a.marksObtained / a.maxMarks) * 100, 0) /
              totalSubjects
            ).toFixed(1)
          : '0.0';

      const avgAttendance =
        totalSubjects > 0
          ? (studentAcademics.reduce((sum, a) => sum + a.attendance, 0) / totalSubjects).toFixed(1)
          : '0.0';

      const totalTopics = studentPlacements.length;
      const completedTopics = studentPlacements.filter((p) => p.status === 'Completed').length;
      const placementPercentage =
        totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

      return {
        _id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch,
        semester: student.semester,
        createdAt: student.createdAt,
        totalSubjects,
        avgMarks: Number(avgMarks),
        avgAttendance: Number(avgAttendance),
        completedTopics,
        totalTopics,
        placementPercentage,
        isAttendanceShort: Number(avgAttendance) < 75 && totalSubjects > 0,
        isPlacementReady: placementPercentage >= 70,
      };
    });

    res.status(200).json({
      success: true,
      count: enrichedStudents.length,
      students: enrichedStudents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get comprehensive student report (profile + subjects + placement topics)
// @route   GET /api/admin/students/:id
// @access  Private (Admin Only)
const getStudentDetailReport = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id).select('-password');
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student record not found.',
      });
    }

    const [academics, placements] = await Promise.all([
      Academic.find({ studentId: student._id }).sort({ createdAt: -1 }),
      Placement.find({ studentId: student._id }).sort({ _id: 1 }),
    ]);

    res.status(200).json({
      success: true,
      student,
      academics,
      placements,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student and cascade delete their academic and placement data
// @route   DELETE /api/admin/students/:id
// @access  Private (Admin Only)
const deleteStudentAccount = async (req, res, next) => {
  try {
    const studentId = req.params.id;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student account not found.',
      });
    }

    if (student.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete an administrator account.',
      });
    }

    // Cascade delete related records
    await Promise.all([
      Student.findByIdAndDelete(studentId),
      Academic.deleteMany({ studentId }),
      Placement.deleteMany({ studentId }),
    ]);

    res.status(200).json({
      success: true,
      message: `Student ${student.name} and all related records deleted successfully from MongoDB Atlas.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminOverview,
  getAdminStudentsList,
  getStudentDetailReport,
  deleteStudentAccount,
};
