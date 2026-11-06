// Base API URL from Vite environment variable (defaults to localhost:5000/api)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Token and User persistence keys
const TOKEN_KEY = 'student_hub_jwt';
const USER_KEY = 'student_hub_user';

// Core request wrapper handling authorization header, JSON body, and errors
const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem(TOKEN_KEY);

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      // If token expired or invalid, clear local auth
      if (response.status === 401 && !endpoint.includes('/auth/login')) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      }
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// -------------------------------------------------------------
// Authentication Services
// -------------------------------------------------------------
export const authService = {
  login: async (credentials) => {
    const res = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (res.token && res.student) {
      localStorage.setItem(TOKEN_KEY, res.token);
      localStorage.setItem(USER_KEY, JSON.stringify(res.student));
    }
    return res;
  },

  register: async (studentData) => {
    const res = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
    if (res.token && res.student) {
      localStorage.setItem(TOKEN_KEY, res.token);
      localStorage.setItem(USER_KEY, JSON.stringify(res.student));
    }
    return res;
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken: () => localStorage.getItem(TOKEN_KEY),

  getStoredUser: () => {
    try {
      const user = localStorage.getItem(USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  setStoredUser: (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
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

