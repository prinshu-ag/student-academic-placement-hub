import React from 'react';
import { Pencil, Trash2, BookOpen, AlertCircle } from 'lucide-react';

const AcademicTable = ({ records = [], onEdit, onDelete, isReadOnly = false }) => {
  if (records.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <BookOpen size={28} />
        </div>
        <h3>No Academic Records Found</h3>
        <p>No subjects have been added to your profile yet. Add your semester subjects to calculate your academic performance.</p>
      </div>
    );
  }

  const getScoreBadgeClass = (percentage) => {
    if (percentage >= 75) return 'badge-score-high';
    if (percentage >= 50) return 'badge-score-mid';
    return 'badge-score-low';
  };

  const getAttendanceBadgeClass = (attendance) => {
    if (attendance >= 75) return 'badge-completed';
    return 'badge-score-low';
  };

  return (
    <div className="table-responsive">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Subject Name</th>
            <th>Code</th>
            <th>Marks</th>
            <th>Score %</th>
            <th>Attendance %</th>
            {!isReadOnly && <th style={{ textAlign: 'right' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => {
            const percentage = ((record.marksObtained / record.maxMarks) * 100).toFixed(1);
            const isAttendanceShort = record.attendance < 75;

            return (
              <tr key={record._id}>
                <td style={{ fontWeight: 600 }}>{record.subjectName}</td>
                <td>
                  <span
                    style={{
                      background: '#f1f5f9',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      fontSize: '0.82rem',
                    }}
                  >
                    {record.subjectCode}
                  </span>
                </td>
                <td>
                  {record.marksObtained} / {record.maxMarks}
                </td>
                <td>
                  <span className={`badge ${getScoreBadgeClass(Number(percentage))}`}>
                    {percentage}%
                  </span>
                </td>
                <td>
                  <span className={`badge ${getAttendanceBadgeClass(record.attendance)}`}>
                    {isAttendanceShort && <AlertCircle size={12} />}
                    {record.attendance}%
                  </span>
                </td>
                {!isReadOnly && (
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button
                        onClick={() => onEdit && onEdit(record)}
                        className="btn-icon"
                        title="Edit Record"
                        aria-label={`Edit ${record.subjectName}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => onDelete && onDelete(record._id)}
                        className="btn-icon btn-icon-danger"
                        title="Delete Record"
                        aria-label={`Delete ${record.subjectName}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AcademicTable;
