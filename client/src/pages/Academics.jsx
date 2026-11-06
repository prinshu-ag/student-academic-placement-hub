import React, { useState, useEffect } from 'react';
import { Plus, X, AlertCircle, CheckCircle, GraduationCap } from 'lucide-react';
import AcademicTable from '../components/AcademicTable';
import { academicService } from '../services/api';

const Academics = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    subjectName: '',
    subjectCode: '',
    marksObtained: '',
    maxMarks: '100',
    attendance: '',
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await academicService.getAll();
      setRecords(data.records || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch academic records.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (record = null) => {
    setError('');
    setSuccessMsg('');
    if (record) {
      setEditingId(record._id);
      setFormData({
        subjectName: record.subjectName,
        subjectCode: record.subjectCode,
        marksObtained: record.marksObtained.toString(),
        maxMarks: record.maxMarks.toString(),
        attendance: record.attendance.toString(),
      });
    } else {
      setEditingId(null);
      setFormData({
        subjectName: '',
        subjectCode: '',
        marksObtained: '',
        maxMarks: '100',
        attendance: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const { subjectName, subjectCode, marksObtained, maxMarks, attendance } = formData;

    if (!subjectName.trim() || !subjectCode.trim()) {
      return 'Subject name and subject code are required.';
    }

    const marks = Number(marksObtained);
    const max = Number(maxMarks);
    const att = Number(attendance);

    if (isNaN(marks) || isNaN(max) || isNaN(att)) {
      return 'Marks obtained, max marks, and attendance must be valid numbers.';
    }

    if (marks < 0) {
      return 'Marks obtained cannot be negative.';
    }

    if (max <= 0) {
      return 'Maximum marks must be greater than zero.';
    }

    if (marks > max) {
      return 'Marks obtained cannot exceed maximum marks.';
    }

    if (att < 0 || att > 100) {
      return 'Attendance must be between 0% and 100%.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const payload = {
        subjectName: formData.subjectName.trim(),
        subjectCode: formData.subjectCode.trim().toUpperCase(),
        marksObtained: Number(formData.marksObtained),
        maxMarks: Number(formData.maxMarks),
        attendance: Number(formData.attendance),
      };

      if (editingId) {
        await academicService.update(editingId, payload);
        setSuccessMsg('Academic record updated successfully!');
      } else {
        await academicService.create(payload);
        setSuccessMsg('Academic record added successfully to MongoDB Atlas!');
      }

      handleCloseModal();
      await fetchRecords();
    } catch (err) {
      setError(err.message || 'Operation failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this academic record?')) {
      try {
        setError('');
        await academicService.delete(id);
        setSuccessMsg('Academic record deleted successfully!');
        await fetchRecords();
      } catch (err) {
        setError(err.message || 'Failed to delete record.');
      }
    }
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Academic Records</h2>
            <p className="card-subtitle">
              Manage your semester subjects, marks obtained, and attendance records
            </p>
          </div>
          <button onClick={() => handleOpenModal()} className="btn btn-primary">
            <Plus size={18} />
            <span>Add New Subject</span>
          </button>
        </div>

        {error && (
          <div className="alert alert-danger">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="alert alert-success">
            <CheckCircle size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="loading-screen">
            <div className="spinner"></div>
            <p>Fetching records from MongoDB Atlas...</p>
          </div>
        ) : (
          <AcademicTable
            records={records}
            onEdit={handleOpenModal}
            onDelete={handleDelete}
          />
        )}
      </div>

      {/* Add / Edit Academic Record Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Academic Record' : 'Add Academic Record'}</h3>
              <button
                className="modal-close"
                onClick={handleCloseModal}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {error && (
                  <div className="alert alert-danger" style={{ marginBottom: '16px' }}>
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="subjectName">
                    Subject Name
                  </label>
                  <input
                    id="subjectName"
                    name="subjectName"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Design and Analysis of Algorithms"
                    value={formData.subjectName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subjectCode">
                    Subject Code
                  </label>
                  <input
                    id="subjectCode"
                    name="subjectCode"
                    type="text"
                    className="form-input"
                    placeholder="e.g. IT601"
                    value={formData.subjectCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="marksObtained">
                      Marks Obtained
                    </label>
                    <input
                      id="marksObtained"
                      name="marksObtained"
                      type="number"
                      step="any"
                      min="0"
                      className="form-input"
                      placeholder="e.g. 85"
                      value={formData.marksObtained}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="maxMarks">
                      Maximum Marks
                    </label>
                    <input
                      id="maxMarks"
                      name="maxMarks"
                      type="number"
                      step="any"
                      min="1"
                      className="form-input"
                      placeholder="e.g. 100"
                      value={formData.maxMarks}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="attendance">
                    Attendance Percentage (%)
                  </label>
                  <input
                    id="attendance"
                    name="attendance"
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    className="form-input"
                    placeholder="e.g. 88"
                    value={formData.attendance}
                    onChange={handleInputChange}
                    required
                  />
                  <small style={{ color: '#64748b', fontSize: '0.78rem' }}>
                    Minimum 75% attendance is required as per university criteria.
                  </small>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? (
                    <span className="spinner spinner-light"></span>
                  ) : editingId ? (
                    'Save Changes'
                  ) : (
                    'Add Record'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Academics;
