import express from 'express';
import mongoose from 'mongoose';
import { Faculty } from '../models/faculty.model.js';
import asyncHandler from 'express-async-handler';
import { mockDb } from '../mock/mockdb.js';

const router = express.Router();

// Get all faculty
router.get('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const faculty = await Faculty.find({}).populate('coursesAssigned');
    res.json(faculty);
    return;
  }
  res.json(mockDb.getFaculty());
}));

// Get faculty by ID
router.get('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const faculty = await Faculty.findById(req.params.id).populate('coursesAssigned');
    if (!faculty) {
      res.status(404);
      throw new Error('Faculty not found');
    }
    res.json(faculty);
    return;
  }
  const f = mockDb.getFacultyById(req.params.id);
  if (!f) {
    res.status(404);
    throw new Error('Faculty not found');
  }
  res.json(f);
}));

// Create faculty
router.post('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const faculty = await Faculty.create(req.body);
    res.status(201).json(faculty);
    return;
  }
  const f = mockDb.createFaculty(req.body);
  res.status(201).json(f);
}));

// Update faculty
router.put('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!faculty) {
      res.status(404);
      throw new Error('Faculty not found');
    }
    res.json(faculty);
    return;
  }
  const updated = mockDb.updateFaculty(req.params.id, req.body);
  if (!updated) {
    res.status(404);
    throw new Error('Faculty not found');
  }
  res.json(updated);
}));

// Delete faculty
router.delete('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) {
      res.status(404);
      throw new Error('Faculty not found');
    }
    res.json({ message: 'Faculty removed' });
    return;
  }
  const ok = mockDb.deleteFaculty(req.params.id);
  if (!ok) {
    res.status(404);
    throw new Error('Faculty not found');
  }
  res.json({ message: 'Faculty removed' });
}));

export const facultyRoutes = router;