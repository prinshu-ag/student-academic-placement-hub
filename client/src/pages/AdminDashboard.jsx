import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  CalendarCheck,
  Briefcase,
  AlertTriangle,
  Award,
  ArrowRight,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { adminService } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAcademicRecords: 0,
    batchAvgMarks: '0.0%',
    batchAvgAttendance: '0.0%',
    batchPlacementReadiness: '0%',
    lowAttendanceCount: 0,
    placementReadyCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getOverview();
      if (data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      setError(err.message || 'Failed to load administrator analytics.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading college batch analytics from MongoDB Atlas...</p>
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

      {/* Admin Welcome Banner */}
      <div
        className="dashboard-welcome"
        style={{
          background: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 60%, #8b5cf6 100%)',
        }}
      >
        <h2>Training & Placement Officer (TPO) Portal 🎓</h2>
        <p>
          College-wide continuous assessment overview. Monitor batch placement readiness, academic performance, and attendance criteria across all engineering branches.
        </p>
      </div>

      {/* Macro Analytics Grid */}
      <div className="stats-grid">
        <StatCard
          title="Total Registered Students"
          value={stats.totalStudents}
          subtext="Active student accounts"
          icon={Users}
          colorClass="icon-purple"
        />
        <StatCard
          title="Batch Avg Marks"
          value={stats.batchAvgMarks}
          subtext={`From ${stats.totalAcademicRecords} submitted subjects`}
          icon={GraduationCap}
          colorClass="icon-blue"
        />
        <StatCard
          title="Batch Avg Attendance"
          value={stats.batchAvgAttendance}
          subtext="Across all semester subjects"
          icon={CalendarCheck}
          colorClass="icon-green"
        />
        <StatCard
          title="Placement Readiness"
          value={stats.batchPlacementReadiness}
          subtext="Overall syllabus coverage"
          icon={Briefcase}
          colorClass="icon-amber"
        />
      </div>

      {/* Batch Action Alerts */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        {/* Short Attendance Alert Card */}
        <div
          className="card"
          style={{
            borderColor: stats.lowAttendanceCount > 0 ? '#fca5a5' : '#e2e8f0',
            backgroundColor: stats.lowAttendanceCount > 0 ? '#fff5f5' : '#ffffff',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: '#fee2e2',
                color: '#dc2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <AlertTriangle size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#991b1b' }}>
                {stats.lowAttendanceCount} Student(s)
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#7f1d1d' }}>
                Attendance below 75% threshold
              </p>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <Link
              to="/admin/students?filter=lowAttendance"
              className="btn btn-sm"
              style={{
                background: '#dc2626',
                color: 'white',
                width: '100%',
                justifyContent: 'center',
              }}
            >
              <span>Review Defaulters List</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Placement Ready Shortlist Card */}
        <div
          className="card"
          style={{
            borderColor: stats.placementReadyCount > 0 ? '#86efac' : '#e2e8f0',
            backgroundColor: stats.placementReadyCount > 0 ? '#f0fdf4' : '#ffffff',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                background: '#dcfce7',
                color: '#16a34a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Award size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#166534' }}>
                {stats.placementReadyCount} Candidate(s)
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#14532d' }}>
                Placement readiness &ge; 70% (Drive Ready)
              </p>
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <Link
              to="/admin/placement-ready"
              className="btn btn-sm"
              style={{
                background: '#16a34a',
                color: 'white',
                width: '100%',
                justifyContent: 'center',
              }}
            >
              <span>View Shortlisted Candidates</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Directory Quick Navigation */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Manage College Students</h3>
            <p className="card-subtitle">
              Inspect individual student dossiers, marks sheets, and placement syllabus coverage
            </p>
          </div>
          <Link to="/admin/students" className="btn btn-primary">
            <Users size={16} />
            <span>Open Student Directory</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
