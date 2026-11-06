const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');
const { seedAdminAccount } = require('./controllers/authController');

// Route handlers
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const academicRoutes = require('./routes/academicRoutes');
const placementRoutes = require('./routes/placementRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// 1. CORS Middleware configuration
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

// 2. Body Parser Middleware
app.use(express.json());

// 3. Custom Request Logger Middleware
app.use(requestLogger);

// API Health Check
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Academic & Placement Hub API is running.',
    timestamp: new Date().toISOString(),
  });
});

// 4. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/academics', academicRoutes);
app.use('/api/placement', placementRoutes);
app.use('/api/admin', adminRoutes);

// 404 Route Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl} - Route not found`,
  });
});

// 5. Centralized Error Handling Middleware
app.use(errorHandler);

// Start server only after successful MongoDB Atlas connection
const startServer = async () => {
  try {
    console.log('Initiating MongoDB Atlas connection...');
    await connectDB();

    // Seed default college admin user if missing
    await seedAdminAccount();

    app.listen(PORT, () => {
      console.log(`Server is running in development mode on port ${PORT}`);
      console.log(`Backend API URL: http://localhost:${PORT}/api`);
      console.log(`Allowed Client URL: ${CLIENT_URL}`);
      console.log('Ready to accept student & admin requests.');
    });
  } catch (error) {
    console.error('Fatal error during startup:', error.message);
    process.exit(1);
  }
};

startServer();
