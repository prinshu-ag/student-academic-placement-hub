const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Ensure environment variables are loaded
dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      console.error('====================================================');
      console.error('DATABASE CONNECTION ERROR:');
      console.error('MONGO_URI is missing from your environment variables.');
      console.error('Please configure your MongoDB Atlas connection string in server/.env');
      console.error('See server/.env.example and README.md for instructions.');
      console.error('====================================================');
      process.exit(1);
    }

    // Connect to MongoDB Atlas without exposing password in logs
    const conn = await mongoose.connect(mongoURI);

    console.log('----------------------------------------------------');
    console.log(`MongoDB Atlas Connected Successfully!`);
    console.log(`Cluster Host : ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);
    console.log('----------------------------------------------------');
  } catch (error) {
    console.error('====================================================');
    console.error('MongoDB Atlas Connection Failed!');
    console.error('Connection failed. Verify database configuration.');
    console.error('Common causes:');
    console.error(' 1. Invalid username or password in MONGO_URI.');
    console.error(' 2. Network Access IP whitelist is not configured in MongoDB Atlas (allow only trusted IP addresses).');
    console.error(' 3. Special characters in password were not URL-encoded.');
    console.error(' 4. Firewall or internet connection is blocking outgoing traffic to MongoDB Atlas.');
    console.error('====================================================');
    process.exit(1);
  }
};

module.exports = connectDB;
