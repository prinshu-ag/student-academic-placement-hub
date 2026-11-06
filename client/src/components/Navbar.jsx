import React from 'react';
import { Menu, Shield } from 'lucide-react';
import { authService } from '../services/api';

const Navbar = ({ title, toggleSidebar }) => {
  const user = authService.getStoredUser() || { name: 'Student', branch: 'B.Tech IT' };
  const isAdmin = user.role === 'admin';

  // Calculate initials (e.g. "Rahul Kumar" -> "RK")
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <header className="navbar">
      <div className="navbar-title">
        <button
          className="mobile-menu-btn"
          onClick={toggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={24} />
        </button>
        <h1>{title}</h1>
      </div>

      <div className="user-profile-badge">
        <div
          className="user-avatar"
          style={
            isAdmin
              ? { backgroundColor: '#f3e8ff', color: '#7c3aed', borderColor: '#d8b4fe' }
              : {}
          }
        >
          {isAdmin ? <Shield size={18} /> : getInitials(user.name)}
        </div>
        <div className="user-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="user-name">{user.name}</span>
            {isAdmin && (
              <span
                style={{
                  background: '#7c3aed',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                }}
              >
                ADMIN
              </span>
            )}
          </div>
          <span className="user-branch">
            {user.branch} {user.semester && !isAdmin ? `(Sem ${user.semester})` : ''}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
