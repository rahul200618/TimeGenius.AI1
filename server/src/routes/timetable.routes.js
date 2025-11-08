import express from 'express';
import mongoose from 'mongoose';
import { Timetable } from '../models/timetable.model.js';
import asyncHandler from 'express-async-handler';
import { generateOptimizedTimetable } from '../services/timetable.service.js';
import { mockDb } from '../mock/mockdb.js';

const router = express.Router();

// Get all timetables
router.get('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const timetables = await Timetable.find({})
      .populate({
        path: 'schedule.slots.course',
        populate: { path: 'assignedFaculty' }
      })
      .populate('schedule.slots.faculty')
      .populate('schedule.slots.room');
    res.json(timetables);
    return;
  }
  res.json(mockDb.getTimetables());
}));

// Get timetable by ID
router.get('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const timetable = await Timetable.findById(req.params.id)
      .populate({
        path: 'schedule.slots.course',
        populate: { path: 'assignedFaculty' }
      })
      .populate('schedule.slots.faculty')
      .populate('schedule.slots.room');
    if (!timetable) {
      res.status(404);
      throw new Error('Timetable not found');
    }
    res.json(timetable);
    return;
  }
  const t = mockDb.getTimetableById(req.params.id);
  if (!t) {
    res.status(404);
    throw new Error('Timetable not found');
  }
  res.json(t);
}));

// Generate new timetable
router.post('/generate', asyncHandler(async (req, res) => {
  const { semester, department, academicYear } = req.body;
  if (mongoose.connection.readyState === 1) {
    const timetable = await generateOptimizedTimetable(semester, department, academicYear);
    res.status(201).json(timetable);
    return;
  }

  // Fallback: generate a simple mock timetable using mock DB data
  const mockCourses = mockDb.getCourses().filter(c => c.department === department || !department);
  const mockRooms = mockDb.getRooms();
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const times = ['09:00-10:00','10:00-11:00','11:00-12:00','14:00-15:00'];

  const schedule = days.map(day => ({ day, slots: times.map(time => ({ time, course: null, faculty: null, room: null })) }));
  let courseIdx = 0;
  for (const day of schedule) {
    for (let i=0;i<day.slots.length && courseIdx < mockCourses.length;i++) {
      const course = mockCourses[courseIdx++];
      day.slots[i].course = course;
      day.slots[i].room = mockRooms[0] || null;
    }
  }

  const tt = mockDb.createTimetable({ semester, department, academicYear, schedule, conflicts: [], status: 'draft' });
  res.status(201).json(tt);
}));

// Update timetable
router.put('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate({
        path: 'schedule.slots.course',
        populate: { path: 'assignedFaculty' }
      })
      .populate('schedule.slots.faculty')
      .populate('schedule.slots.room');
    if (!timetable) {
      res.status(404);
      throw new Error('Timetable not found');
    }
    res.json(timetable);
    return;
  }
  const updated = mockDb.updateTimetable(req.params.id, req.body);
  if (!updated) {
    res.status(404);
    throw new Error('Timetable not found');
  }
  res.json(updated);
}));

// Delete timetable
router.delete('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) {
      res.status(404);
      throw new Error('Timetable not found');
    }
    res.json({ message: 'Timetable removed' });
    return;
  }
  const ok = mockDb.deleteTimetable(req.params.id);
  if (!ok) {
    res.status(404);
    throw new Error('Timetable not found');
  }
  res.json({ message: 'Timetable removed' });
}));

// Publish timetable
router.put('/:id/publish', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      { status: 'published' },
      { new: true }
    );
    if (!timetable) {
      res.status(404);
      throw new Error('Timetable not found');
    }
    res.json(timetable);
    return;
  }
  const t = mockDb.updateTimetable(req.params.id, { status: 'published' });
  if (!t) {
    res.status(404);
    throw new Error('Timetable not found');
  }
  res.json(t);
}));

export const timetableRoutes = router;