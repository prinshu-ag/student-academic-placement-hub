import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  CheckCircle2,
  Clock,
  CircleAlert,
  AlertCircle,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { adminService } from '../services/api';

const AdminStudents = () => {
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [statusFilter, setStatusFilter] = useState(initialFilter); // 'all', 'lowAttendance', 'placementReady'

  // Detailed Modal State
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [dossierLoading, setDossierLoading] = useState(false);
  const [studentDossier, setStudentDossier] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getStudents();
      setStudents(data.students || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch student directory.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDossier = async (studentId) => {
    try {
      setDossierLoading(true);
      setSelectedStudent(studentId);
      const data = await adminService.getStudentDetails(studentId);
      setStudentDossier(data);
    } catch (err) {
      alert('Failed to load student dossier: ' + err.message);
    } finally {
      setDossierLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
    setStudentDossier(null);
  };

  const handleDeleteStudent = async (studentId, studentName) => {
    if (
      window.confirm(
        `Are you sure you want to permanently delete student "${studentName}" and all their academic & placement records from MongoDB Atlas?`
      )
    ) {
      try {
        setError('');
        await adminService.deleteStudent(studentId);
        setSuccessMsg(`Student "${studentName}" deleted successfully.`);
        await fetchStudents();
      } catch (err) {
        setError(err.message || 'Failed to delete student.');
      }
    }
  };

  // Distinct branches
  const branches = ['All', ...new Set(students.map((s) => s.branch).filter(Boolean))];

  // Filtering
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBranch = selectedBranch === 'All' || student.branch === selectedBranch;

    let matchesStatus = true;
    if (statusFilter === 'lowAttendance') {
      matchesStatus = student.isAttendanceShort;
    } else if (statusFilter === 'placementReady') {
      matchesStatus = student.isPlacementReady;
    }

    return matchesSearch && matchesBranch && matchesStatus;
  });

  return (
    <div>
      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 className="card-title">Student Directory & Dossiers</h2>
            <p className="card-subtitle">
              Inspect student marks sheets, attendance records, and placement prep
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setStatusFilter('all')}
              className={`btn btn-sm ${statusFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            >
              All Students ({students.length})
            </button>
            <button
              onClick={() => setStatusFilter('placementReady')}
              className={`btn btn-sm ${statusFilter === 'placementReady' ? 'btn-primary' : 'btn-secondary'}`}
              style={statusFilter === 'placementReady' ? { background: '#16a34a' } : {}}
            >
              Drive Ready (&ge; 70%)
            </button>
            <button
              onClick={() => setStatusFilter('lowAttendance')}
              className={`btn btn-sm ${statusFilter === 'lowAttendance' ? 'btn-danger' : 'btn-secondary'}`}
            >
              Attendance Short (&lt; 75%)
            </button>
          </div>
        </div>

        {/* Search and Branch Filter Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px',
            marginBottom: '20px',
          }}
        >
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search by student name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div>
            <select
              className="form-select"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              <option value="All">All Engineering Branches</option>
              {branches
                .filter((b) => b !== 'All')
                .map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="alert alert-success">
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="loading-screen">
            <div className="spinner"></div>
            <p>Loading student directory from MongoDB Atlas...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Users size={28} />
            </div>
            <h3>No Students Match Criteria</h3>
            <p>Try clearing filters or search query.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student Info</th>
                  <th>Branch / Sem</th>
                  <th>Subjects</th>
                  <th>Avg Marks %</th>
                  <th>Attendance %</th>
                  <th>Placement Prep</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) => (
                  <tr key={s._id}>
                    <td>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{s.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{s.email}</div>
                    </td>
                    <td>
                      <div>{s.branch}</div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          background: '#f1f5f9',
                          padding: '1px 6px',
                          borderRadius: '4px',
                        }}
                      >
                        Sem {s.semester}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600 }}>{s.totalSubjects}</span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          s.avgMarks >= 75
                            ? 'badge-score-high'
                            : s.avgMarks >= 50
                            ? 'badge-score-mid'
                            : 'badge-score-low'
                        }`}
                      >
                        {s.avgMarks}%
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          s.isAttendanceShort ? 'badge-score-low' : 'badge-completed'
                        }`}
                      >
                        {s.isAttendanceShort && <AlertTriangle size={12} />}
                        {s.avgAttendance}%
                      </span>
                    </td>
                    <td>
                      <div style={{ minWidth: '120px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.75rem',
                            marginBottom: '4px',
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{s.placementPercentage}% Ready</span>
                          <span style={{ color: '#64748b' }}>
                            {s.completedTopics}/{s.totalTopics}
                          </span>
                        </div>
                        <div className="progress-container" style={{ height: '6px' }}>
                          <div
                            className="progress-fill"
                            style={{ width: `${s.placementPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '8px' }}>
                        <button
                          onClick={() => handleViewDossier(s._id)}
                          className="btn-icon"
                          title="Inspect Student Dossier"
                          style={{ color: '#1d4ed8' }}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(s._id, s.name)}
                          className="btn-icon btn-icon-danger"
                          title="Delete Student"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inspect Student Dossier Modal */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div
            className="modal-content"
            style={{ maxWidth: '780px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Student Detailed Dossier</h3>
                {studentDossier && (
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    {studentDossier.student.name} • {studentDossier.student.email}
                  </p>
                )}
              </div>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              {dossierLoading || !studentDossier ? (
                <div className="loading-screen" style={{ minHeight: '200px' }}>
                  <div className="spinner"></div>
                  <p>Fetching full academic & placement report...</p>
                </div>
              ) : (
                <div>
                  {/* Academic Subjects List */}
                  <div style={{ marginBottom: '24px' }}>
                    <h4
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '12px',
                        color: '#1e293b',
                      }}
                    >
                      <GraduationCap size={18} color="#1d4ed8" />
                      <span>Semester Subjects & Marks ({studentDossier.academics.length})</span>
                    </h4>

                    {studentDossier.academics.length === 0 ? (
                      <p style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
                        No academic subjects submitted by this student yet.
                      </p>
                    ) : (
                      <div className="table-responsive">
                        <table className="custom-table">
                          <thead>
                            <tr>
                              <th>Subject</th>
                              <th>Code</th>
                              <th>Marks</th>
                              <th>Score %</th>
                              <th>Attendance</th>
                            </tr>
                          </thead>
                          <tbody>
                            {studentDossier.academics.map((sub) => {
                              const pct = ((sub.marksObtained / sub.maxMarks) * 100).toFixed(1);
                              return (
                                <tr key={sub._id}>
                                  <td style={{ fontWeight: 600 }}>{sub.subjectName}</td>
                                  <td>{sub.subjectCode}</td>
                                  <td>
                                    {sub.marksObtained}/{sub.maxMarks}
                                  </td>
                                  <td>
                                    <span
                                      className={`badge ${
                                        pct >= 75 ? 'badge-score-high' : 'badge-score-mid'
                                      }`}
                                    >
                                      {pct}%
                                    </span>
                                  </td>
                                  <td>
                                    <span
                                      className={`badge ${
                                        sub.attendance < 75
                                          ? 'badge-score-low'
                                          : 'badge-completed'
                                      }`}
                                    >
                                      {sub.attendance}%
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Placement Topics Progress */}
                  <div>
                    <h4
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '12px',
                        color: '#1e293b',
                      }}
                    >
                      <Briefcase size={18} color="#16a34a" />
                      <span>Placement Preparation Topics (10 CS Core)</span>
                    </h4>

                    <div className="table-responsive">
                      <table className="custom-table">
                        <thead>
                          <tr>
                            <th>Topic Name</th>
                            <th>Category</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {studentDossier.placements.map((p) => (
                            <tr key={p._id}>
                              <td style={{ fontWeight: 600 }}>{p.topicName}</td>
                              <td>{p.category}</td>
                              <td>
                                {p.status === 'Completed' ? (
                                  <span className="badge badge-completed">
                                    <CheckCircle2 size={13} /> Completed
                                  </span>
                                ) : p.status === 'In Progress' ? (
                                  <span className="badge badge-in-progress">
                                    <Clock size={13} /> In Progress
                                  </span>
                                ) : (
                                  <span className="badge badge-not-started">
                                    <CircleAlert size={13} /> Not Started
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStudents;
