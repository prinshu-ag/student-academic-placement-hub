import React, { useState, useEffect } from 'react';
import { Award, Briefcase, Users, Download, Eye, GraduationCap, CheckCircle2 } from 'lucide-react';
import { adminService } from '../services/api';

const AdminPlacementReady = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cutoff, setCutoff] = useState(70);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await adminService.getStudents();
      setStudents(data.students || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const shortlistedStudents = students.filter(
    (s) => s.placementPercentage >= cutoff
  );

  return (
    <div>
      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 className="card-title">Campus Placement Drive Shortlist</h2>
            <p className="card-subtitle">
              Candidates who meet the technical preparation benchmark for recruitment drives
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
              Readiness Cutoff:
            </span>
            <select
              className="form-select"
              style={{ width: 'auto', padding: '6px 12px' }}
              value={cutoff}
              onChange={(e) => setCutoff(Number(e.target.value))}
            >
              <option value="50">&ge; 50% Syllabus Covered</option>
              <option value="70">&ge; 70% Syllabus Covered (Recommended)</option>
              <option value="90">&ge; 90% Highly Prepared</option>
              <option value="100">100% Full Syllabus Done</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-screen">
            <div className="spinner"></div>
            <p>Filtering candidates from MongoDB Atlas...</p>
          </div>
        ) : shortlistedStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
              <Award size={28} />
            </div>
            <h3>No Candidates Meet {cutoff}% Cutoff Yet</h3>
            <p>Students are currently updating their topic progress. Lower the cutoff or check back soon.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>Rank</th>
                  <th>Student Candidate</th>
                  <th>Branch / Sem</th>
                  <th>Placement Readiness</th>
                  <th>Topics Done</th>
                  <th>Academic Score %</th>
                  <th>Eligibility</th>
                </tr>
              </thead>
              <tbody>
                {shortlistedStudents
                  .sort((a, b) => b.placementPercentage - a.placementPercentage)
                  .map((s, index) => (
                    <tr key={s._id}>
                      <td style={{ fontWeight: 700, color: '#64748b' }}>#{index + 1}</td>
                      <td>
                        <div style={{ fontWeight: 600, color: '#0f172a' }}>{s.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{s.email}</div>
                      </td>
                      <td>
                        {s.branch} (Sem {s.semester})
                      </td>
                      <td>
                        <span className="badge badge-completed" style={{ fontSize: '0.85rem' }}>
                          <CheckCircle2 size={14} />
                          <span>{s.placementPercentage}% Ready</span>
                        </span>
                      </td>
                      <td style={{ fontWeight: 600 }}>
                        {s.completedTopics} / {s.totalTopics}
                      </td>
                      <td>{s.avgMarks > 0 ? `${s.avgMarks}%` : 'N/A'}</td>
                      <td>
                        <span
                          style={{
                            background: '#dcfce7',
                            color: '#166534',
                            padding: '3px 10px',
                            borderRadius: '9999px',
                            fontWeight: 600,
                            fontSize: '0.78rem',
                          }}
                        >
                          Drive Eligible
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPlacementReady;
