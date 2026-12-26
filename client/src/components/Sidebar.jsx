import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  Briefcase,
  User,
  LogOut,
  BookOpenCheck,
  Users,
  Award,
  ShieldCheck,
} from 'lucide-react';
import { authService } from '../services/api';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const user = authService.getStoredUser() || {};
  const isAdmin = user.role === 'admin';

  const handleLogout = async () => {
    try { await authService.logout(); navigate('/login'); }
    catch { alert('Logout failed. Please try again.'); }
  };

  const studentLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/academics', label: 'Academic Records', icon: GraduationCap },
    { to: '/placement', label: 'Placement Prep', icon: Briefcase },
    { to: '/profile', label: 'Student Profile', icon: User },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'TPO Overview', icon: LayoutDashboard },
    { to: '/admin/students', label: 'Student Directory', icon: Users },
    { to: '/admin/placement-ready', label: 'Placement Shortlist', icon: Award },
  ];

  const navLinks = isAdmin ? adminLinks : studentLinks;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div
          className="sidebar-logo-icon"
          style={{ backgroundColor: isAdmin ? '#7c3aed' : '#1d4ed8' }}
        >
          {isAdmin ? <ShieldCheck size={22} /> : <BookOpenCheck size={22} />}
        </div>
        <div className="sidebar-brand">
          <h2>{isAdmin ? 'TPO Admin' : 'Student Hub'}</h2>
          <p>{isAdmin ? 'Faculty & Placement Cell' : 'Academic & Placement'}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navLinks.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <IconComponent size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn" title="Log out from session">
          <LogOut size={18} />
          <span>Logout ({isAdmin ? 'Admin' : 'Student'})</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
