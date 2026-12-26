// Base API URL from Vite environment variable (defaults to localhost:5000/api)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Only a non-authoritative profile cache is kept in memory; session JWT is HttpOnly.
let currentUser = null;
localStorage.removeItem('student_hub_jwt');
localStorage.removeItem('student_hub_user');
const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options, credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  const data = await response.json();
  if (!response.ok) {
    if (response.status === 401 && !['/auth/login', '/auth/session'].includes(endpoint)) {
      currentUser = null;
      window.location.replace('/login');
    }
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};
export const authService = {
  login: async (credentials) => {
    const res = await request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
    currentUser = res.student;
    return res;
  },
  register: async (studentData) => {
    const res = await request('/auth/register', { method: 'POST', body: JSON.stringify(studentData) });
    currentUser = res.student;
    return res;
  },
  restoreSession: async () => {
    try { currentUser = (await request('/auth/session')).student; }
    catch { currentUser = null; }
  },
  logout: async () => {
    await request('/auth/logout', { method: 'POST' });
    currentUser = null;
  },
  getStoredUser: () => currentUser,
  setStoredUser: (user) => { currentUser = user; },
};

// -------------------------------------------------------------
// Student Profile Services
// -------------------------------------------------------------
export const studentService = {
  getProfile: async () => {
    return await request('/students/me');
  },

  updateProfile: async (profileData) => {
    const res = await request('/students/me', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    if (res.student) {
      authService.setStoredUser(res.student);
    }
    return res;
  },
};

// -------------------------------------------------------------
// Academic Records Services (CRUD)
// -------------------------------------------------------------
export const academicService = {
  getAll: async () => {
    return await request('/academics');
  },

  create: async (recordData) => {
    return await request('/academics', {
      method: 'POST',
      body: JSON.stringify(recordData),
    });
  },

  update: async (id, recordData) => {
    return await request(`/academics/${id}`, {
      method: 'PUT',
      body: JSON.stringify(recordData),
    });
  },

  delete: async (id) => {
    return await request(`/academics/${id}`, {
      method: 'DELETE',
    });
  },
};

// -------------------------------------------------------------
// Placement Preparation Services
// -------------------------------------------------------------
export const placementService = {
  getTopics: async () => {
    return await request('/placement');
  },

  updateStatus: async (id, status) => {
    return await request(`/placement/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};

// -------------------------------------------------------------
// Administrator / TPO Services
// -------------------------------------------------------------
export const adminService = {
  getOverview: async () => {
    return await request('/admin/overview');
  },

  getStudents: async () => {
    return await request('/admin/students');
  },

  getStudentDetails: async (id) => {
    return await request(`/admin/students/${id}`);
  },

  deleteStudent: async (id) => {
    return await request(`/admin/students/${id}`, {
      method: 'DELETE',
    });
  },
};

