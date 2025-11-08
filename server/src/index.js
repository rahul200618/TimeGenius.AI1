import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { facultyRoutes } from './routes/faculty.routes.js';
import { courseRoutes } from './routes/course.routes.js';
import { roomRoutes } from './routes/room.routes.js';
import { timetableRoutes } from './routes/timetable.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/faculty', facultyRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/timetable', timetableRoutes);

// Error handling
app.use(errorHandler);

// Database connection with fallback to in-memory server for development
const startServer = async () => {
  try {
    let mongoUri = process.env.MONGODB_URI;

    // If no external URI provided, try to start an in-memory server (dynamically import)
    if (!mongoUri) {
      try {
        console.log('No MONGODB_URI provided — attempting to start in-memory MongoDB for development');
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        mongoUri = mongod.getUri();
        console.log('In-memory MongoDB started');
      } catch (err) {
        console.warn('mongodb-memory-server not available or failed to start, will try localhost. Error:', err?.message || err);
      }
    }

    if (!mongoUri) {
      mongoUri = 'mongodb://localhost:27017/edunep-scheduler';
    }

    await mongoose.connect(mongoUri, { dbName: process.env.DB_NAME || undefined });
    console.log('Connected to MongoDB at', mongoUri.startsWith('mongodb://') ? mongoUri : '[memory]');
    if (!global.__server_started) {
      app.listen(PORT, () => {
        global.__server_started = true;
        console.log(`Server running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error('MongoDB connection error:', error);
    console.warn('Proceeding without MongoDB; server will run with an in-memory mock DB.');
    if (!global.__server_started) {
      app.listen(PORT, () => {
        global.__server_started = true;
        console.log(`Server running on port ${PORT} (mock DB mode)`);
      });
    }
  }
};

startServer();