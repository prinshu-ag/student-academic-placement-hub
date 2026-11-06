import React from 'react';
import { CheckCircle2, Clock, CircleAlert } from 'lucide-react';

const PlacementProgress = ({ stats = {} }) => {
  const {
    totalTopics = 10,
    completedTopics = 0,
    inProgressTopics = 0,
    notStartedTopics = 0,
    progressPercentage = 0,
  } = stats;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Placement Readiness Progress</h3>
          <p className="card-subtitle">
            {completedTopics} of {totalTopics} core topics completed
          </p>
        </div>
        <span
          className="badge"
          style={{
            backgroundColor: progressPercentage >= 70 ? '#dcfce7' : '#eff6ff',
            color: progressPercentage >= 70 ? '#16a34a' : '#1d4ed8',
            fontSize: '1rem',
            padding: '6px 14px',
          }}
        >
          {progressPercentage}% Ready
        </span>
      </div>

      <div className="progress-container" style={{ height: '14px', marginBottom: '20px' }}>
        <div
          className="progress-fill"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '12px',
        }}
      >
        <div
          style={{
            padding: '12px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <CheckCircle2 size={20} color="#16a34a" />
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Completed</div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{completedTopics}</div>
          </div>
        </div>

        <div
          style={{
            padding: '12px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <Clock size={20} color="#d97706" />
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>In Progress</div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{inProgressTopics}</div>
          </div>
        </div>

        <div
          style={{
            padding: '12px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <CircleAlert size={20} color="#94a3b8" />
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Not Started</div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{notStartedTopics}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementProgress;
