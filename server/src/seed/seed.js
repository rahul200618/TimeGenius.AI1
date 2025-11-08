import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Faculty } from '../models/faculty.model.js';
import { Course } from '../models/course.model.js';
import { Room } from '../models/room.model.js';

dotenv.config();

let MONGODB_URI = process.env.MONGODB_URI || '';

// If no URI provided, and mongodb-memory-server is available, start an in-memory DB
const ensureMongoUri = async () => {
  if (MONGODB_URI) return MONGODB_URI;

  try {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    console.log('Starting in-memory MongoDB for seeding');
    const mongod = await MongoMemoryServer.create();
    MONGODB_URI = mongod.getUri();
    return MONGODB_URI;
  } catch (err) {
    console.warn('mongodb-memory-server not available, falling back to localhost. Error:', err?.message || err);
    MONGODB_URI = 'mongodb://localhost:27017/edunep-scheduler';
    return MONGODB_URI;
  }
};

const sampleFaculty = [
  { name: 'Dr. Asha Rao', email: 'asha.rao@example.edu', department: 'CS', specialization: ['AI','ML'], maxHoursPerDay: 6 },
  { name: 'Dr. Ravi Kumar', email: 'ravi.kumar@example.edu', department: 'CS', specialization: ['Systems'], maxHoursPerDay: 6 },
  { name: 'Dr. Meera N', email: 'meera.n@example.edu', department: 'EE', specialization: ['Power'], maxHoursPerDay: 6 }
];

const sampleCourses = [
  { code: 'CS101', name: 'Intro to Programming', credits: 4, type: 'Major', semester: 1, department: 'CS', requiresLab: true, hoursPerWeek: 3 },
  { code: 'CS102', name: 'Data Structures', credits: 4, type: 'Major', semester: 2, department: 'CS', requiresLab: false, hoursPerWeek: 4 },
  { code: 'EE101', name: 'Basic Electronics', credits: 3, type: 'Major', semester: 1, department: 'EE', requiresLab: true, hoursPerWeek: 3 }
];

const sampleRooms = [
  { number: 'C101', type: 'Classroom', capacity: 60, building: 'Main', floor: 1, facilities: ['Projector'] },
  { number: 'L201', type: 'Lab', capacity: 30, building: 'Block A', floor: 2, facilities: ['Computers', 'AC'] },
  { number: 'S301', type: 'Seminar', capacity: 40, building: 'Annex', floor: 3, facilities: ['Projector'] }
];

async function seed() {
  try {
  await ensureMongoUri();
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for seeding at', MONGODB_URI.startsWith('mongodb://') ? MONGODB_URI : '[memory]');

    // Clear existing data
    await Promise.all([
      Faculty.deleteMany({}),
      Course.deleteMany({}),
      Room.deleteMany({})
    ]);

    // Insert rooms
    const rooms = await Room.insertMany(sampleRooms);
    console.log(`Inserted ${rooms.length} rooms`);

    // Insert faculty
    const faculty = await Faculty.insertMany(sampleFaculty);
    console.log(`Inserted ${faculty.length} faculty`);

    // Assign first faculty to first two CS courses, and third faculty to EE course
    const coursesToInsert = sampleCourses.map((c, idx) => ({
      ...c,
      assignedFaculty: idx === 2 ? faculty[2]._id : faculty[0]._id
    }));

    const courses = await Course.insertMany(coursesToInsert);
    console.log(`Inserted ${courses.length} courses`);

    // Update faculty coursesAssigned
    await Faculty.updateOne({ _id: faculty[0]._id }, { $push: { coursesAssigned: { $each: [courses[0]._id, courses[1]._id] } } });
    await Faculty.updateOne({ _id: faculty[2]._id }, { $push: { coursesAssigned: courses[2]._id } });

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error', err);
    process.exit(1);
  }
}

seed();