import React from 'react';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass = 'icon-blue' }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-info">
        <h4>{title}</h4>
        <div className="stat-card-value">{value}</div>
        {subtext && <div className="stat-card-sub">{subtext}</div>}
      </div>
      {Icon && (
        <div className={`stat-icon-wrapper ${colorClass}`}>
          <Icon size={24} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
