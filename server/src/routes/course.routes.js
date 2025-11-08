import express from 'express';
import mongoose from 'mongoose';
import { Course } from '../models/course.model.js';
import asyncHandler from 'express-async-handler';
import { mockDb } from '../mock/mockdb.js';

const router = express.Router();

// Get all courses
router.get('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const courses = await Course.find({})
      .populate('prerequisites')
      .populate('assignedFaculty');
    res.json(courses);
    return;
  }
  res.json(mockDb.getCourses());
}));

// Get course by ID
router.get('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const course = await Course.findById(req.params.id)
      .populate('prerequisites')
      .populate('assignedFaculty');
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    res.json(course);
    return;
  }
  const c = mockDb.getCourseById(req.params.id);
  if (!c) {
    res.status(404);
    throw new Error('Course not found');
  }
  res.json(c);
}));

// Create course
router.post('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const course = await Course.create(req.body);
    res.status(201).json(course);
    return;
  }
  const c = mockDb.createCourse(req.body);
  res.status(201).json(c);
}));

// Update course
router.put('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    res.json(course);
    return;
  }
  const updated = mockDb.updateCourse(req.params.id, req.body);
  if (!updated) {
    res.status(404);
    throw new Error('Course not found');
  }
  res.json(updated);
}));

// Delete course
router.delete('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    res.json({ message: 'Course removed' });
    return;
  }
  const ok = mockDb.deleteCourse(req.params.id);
  if (!ok) {
    res.status(404);
    throw new Error('Course not found');
  }
  res.json({ message: 'Course removed' });
}));

export const courseRoutes = router;