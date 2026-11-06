import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  CircleAlert,
  AlertCircle,
  CheckCircle,
  Filter,
} from 'lucide-react';
import PlacementProgress from '../components/PlacementProgress';
import { placementService } from '../services/api';

const Placement = () => {
  const [topics, setTopics] = useState([]);
  const [stats, setStats] = useState({
    totalTopics: 10,
    completedTopics: 0,
    inProgressTopics: 0,
    notStartedTopics: 10,
    progressPercentage: 0,
  });
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchPlacementTopics();
  }, []);

  const fetchPlacementTopics = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await placementService.getTopics();
      setTopics(data.topics || []);
      if (data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch placement topics.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (topicId, newStatus) => {
    try {
      setUpdatingId(topicId);
      setError('');
      setSuccessMsg('');

      const res = await placementService.updateStatus(topicId, newStatus);

      // Dynamically update topic in state
      const updatedTopics = topics.map((t) =>
        t._id === topicId ? { ...t, status: res.topic.status } : t
      );
      setTopics(updatedTopics);

      // Recalculate statistics dynamically
      const completed = updatedTopics.filter((t) => t.status === 'Completed').length;
      const inProgress = updatedTopics.filter((t) => t.status === 'In Progress').length;
      const notStarted = updatedTopics.filter((t) => t.status === 'Not Started').length;
      const total = updatedTopics.length;
      const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

      setStats({
        totalTopics: total,
        completedTopics: completed,
        inProgressTopics: inProgress,
        notStartedTopics: notStarted,
        progressPercentage: progress,
      });

      setSuccessMsg(`Status updated to "${newStatus}"!`);
    } catch (err) {
      setError(err.message || 'Failed to update topic status.');
    } finally {
      setUpdatingId(null);
    }
  };

  // Get distinct categories for filtering
  const categories = ['All', ...new Set(topics.map((t) => t.category))];

  const filteredTopics =
    categoryFilter === 'All'
      ? topics
      : topics.filter((t) => t.category === categoryFilter);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="badge badge-completed">
            <CheckCircle2 size={13} />
            <span>Completed</span>
          </span>
        );
      case 'In Progress':
        return (
          <span className="badge badge-in-progress">
            <Clock size={13} />
            <span>In Progress</span>
          </span>
        );
      default:
        return (
          <span className="badge badge-not-started">
            <CircleAlert size={13} />
            <span>Not Started</span>
          </span>
        );
    }
  };

  return (
    <div>
      {/* Placement Readiness Banner & Progress */}
      <PlacementProgress stats={stats} />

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

      {/* Topics List Card */}
      <div className="card">
        <div
          className="card-header"
          style={{ flexWrap: 'wrap', gap: '16px' }}
        >
          <div>
            <h3 className="card-title">Placement Preparation Syllabus</h3>
            <p className="card-subtitle">
              Update the preparation status for each technical and aptitude topic
            </p>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={14} /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`btn btn-sm ${categoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '4px 10px', fontSize: '0.8rem' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-screen">
            <div className="spinner"></div>
            <p>Loading placement tracker from MongoDB Atlas...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>#</th>
                  <th>Topic Name</th>
                  <th>Category</th>
                  <th>Current Status</th>
                  <th style={{ textAlign: 'right' }}>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTopics.map((topic, index) => (
                  <tr key={topic._id}>
                    <td style={{ color: '#94a3b8', fontWeight: 600 }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{topic.topicName}</td>
                    <td>
                      <span
                        style={{
                          background: '#eff6ff',
                          color: '#1d4ed8',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '0.78rem',
                          fontWeight: 500,
                        }}
                      >
                        {topic.category}
                      </span>
                    </td>
                    <td>{getStatusBadge(topic.status)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <select
                        className="form-select"
                        style={{
                          width: 'auto',
                          display: 'inline-block',
                          padding: '6px 10px',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                        value={topic.status}
                        disabled={updatingId === topic._id}
                        onChange={(e) => handleStatusChange(topic._id, e.target.value)}
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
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

export default Placement;
