import React, { useState, useEffect } from 'react';
import { User, Mail, GraduationCap, Calendar, Save, CheckCircle, AlertCircle } from 'lucide-react';
import { studentService } from '../services/api';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    branch: '',
    semester: 1,
    createdAt: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await studentService.getProfile();
      if (data.student) {
        setFormData({
          name: data.student.name || '',
          email: data.student.email || '',
          branch: data.student.branch || '',
          semester: data.student.semester || 1,
          createdAt: data.student.createdAt || '',
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to load student profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError('');
    if (successMsg) setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.branch.trim()) {
      setError('Name and Branch cannot be empty.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setSuccessMsg('');

      const res = await studentService.updateProfile({
        name: formData.name.trim(),
        branch: formData.branch.trim(),
        semester: Number(formData.semester),
      });

      setSuccessMsg('Profile updated successfully in MongoDB Atlas! Dashboard reflects your new info.');
      if (res.student) {
        setFormData((prev) => ({
          ...prev,
          name: res.student.name,
          branch: res.student.branch,
          semester: res.student.semester,
        }));
      }
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading student profile...</p>
      </div>
    );
  }

  const formattedDate = formData.createdAt
    ? new Date(formData.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'N/A';

  return (
    <div style={{ maxWidth: '800px' }}>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">My Student Profile</h2>
            <p className="card-subtitle">
              View and manage your academic profile information stored in MongoDB Atlas
            </p>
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
            <CheckCircle size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Full Name
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              College Email (Read-Only)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              value={formData.email}
              disabled
              title="Email address is linked to authentication and cannot be changed"
            />
            <small style={{ color: '#64748b', fontSize: '0.78rem' }}>
              Email is your unique student account identifier and cannot be modified.
            </small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="branch">
                Branch / Specialization
              </label>
              <select
                id="branch"
                name="branch"
                className="form-select"
                value={formData.branch}
                onChange={handleChange}
                required
              >
                <option value="Information Technology">Information Technology</option>
                <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                <option value="Electronics & Communication">Electronics & Communication</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="semester">
                Current Semester
              </label>
              <select
                id="semester"
                name="semester"
                className="form-select"
                value={formData.semester}
                onChange={handleChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Account Registered On</label>
            <input
              type="text"
              className="form-input"
              value={formattedDate}
              disabled
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
            style={{ marginTop: '12px' }}
          >
            {saving ? (
              <span className="spinner spinner-light"></span>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Save size={18} />
                <span>Save Profile Changes</span>
              </div>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
