import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  Percent,
  CalendarCheck,
  Briefcase,
  ArrowRight,
  PlusCircle,
  AlertCircle,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import AcademicTable from '../components/AcademicTable';
import PlacementProgress from '../components/PlacementProgress';
import { academicService, placementService, studentService } from '../services/api';

const Dashboard = () => {
  const [student, setStudent] = useState(null);
  const [academics, setAcademics] = useState([]);
  const [placementStats, setPlacementStats] = useState({
    totalTopics: 10,
    completedTopics: 0,
    inProgressTopics: 0,
    notStartedTopics: 10,
    progressPercentage: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch profile, academic records, and placement progress in parallel
      const [profileRes, academicRes, placementRes] = await Promise.all([
        studentService.getProfile(),
        academicService.getAll(),
        placementService.getTopics(),
      ]);

      setStudent(profileRes.student);
      setAcademics(academicRes.records || []);

      if (placementRes.stats) {
        setPlacementStats(placementRes.stats);
      }
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data. Ensure server and Atlas are connected.');
    } finally {
      setLoading(false);
    }
  };

  // Dynamic statistics calculations using syllabus array methods (map, reduce)
  const totalSubjects = academics.length;

  const averageMarksPercentage =
    totalSubjects > 0
      ? (
          academics.reduce((sum, item) => {
            const subjectPct = (item.marksObtained / item.maxMarks) * 100;
            return sum + subjectPct;
          }, 0) / totalSubjects
        ).toFixed(1)
      : '0.0';

  const averageAttendance =
    totalSubjects > 0
      ? (
          academics.reduce((sum, item) => sum + item.attendance, 0) / totalSubjects
        ).toFixed(1)
      : '0.0';

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading your academic and placement dashboard...</p>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="alert alert-danger">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="dashboard-welcome">
        <h2>Welcome back, {student?.name || 'Student'}! 👋</h2>
        <p>
          Department of {student?.branch || 'Information Technology'} • Semester {student?.semester || 1}.
          Track your continuous academic performance and crack your dream placement.
        </p>
      </div>

      {/* Dynamic Key Performance Metric Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Subjects"
          value={totalSubjects}
          subtext="Enrolled this semester"
          icon={BookOpen}
          colorClass="icon-blue"
        />
        <StatCard
          title="Average Marks %"
          value={`${averageMarksPercentage}%`}
          subtext={totalSubjects > 0 ? 'Across all subjects' : 'No records yet'}
          icon={GraduationCap}
          colorClass="icon-purple"
        />
        <StatCard
          title="Avg. Attendance"
          value={`${averageAttendance}%`}
          subtext={
            Number(averageAttendance) >= 75
              ? '✅ Above minimum 75% requirement'
              : '⚠️ Below 75% attendance criteria'
          }
          icon={CalendarCheck}
          colorClass="icon-green"
        />
        <StatCard
          title="Placement Topics Done"
          value={`${placementStats.completedTopics} / ${placementStats.totalTopics}`}
          subtext={`${placementStats.progressPercentage}% Syllabus covered`}
          icon={Briefcase}
          colorClass="icon-amber"
        />
      </div>

      {/* Placement Preparation Section */}
      <PlacementProgress stats={placementStats} />

      {/* Academic Overview and Quick Actions */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Academic Records</h3>
            <p className="card-subtitle">
              Showing {Math.min(academics.length, 5)} of {totalSubjects} subjects recorded
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/academics" className="btn btn-primary btn-sm">
              <PlusCircle size={15} />
              <span>Manage Subjects</span>
            </Link>
          </div>
        </div>

        <AcademicTable
          records={academics.slice(0, 5)}
          isReadOnly={true}
        />

        {academics.length > 5 && (
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <Link to="/academics" style={{ color: '#1d4ed8', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>View all {academics.length} subjects</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
