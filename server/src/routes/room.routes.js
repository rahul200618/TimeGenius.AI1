import express from 'express';
import mongoose from 'mongoose';
import { Room } from '../models/room.model.js';
import asyncHandler from 'express-async-handler';
import { mockDb } from '../mock/mockdb.js';

const router = express.Router();

// Get all rooms
router.get('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const rooms = await Room.find({});
    res.json(rooms);
    return;
  }
  res.json(mockDb.getRooms());
}));

// Get room by ID
router.get('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const room = await Room.findById(req.params.id);
    if (!room) {
      res.status(404);
      throw new Error('Room not found');
    }
    res.json(room);
    return;
  }
  const r = mockDb.getRoomById(req.params.id);
  if (!r) {
    res.status(404);
    throw new Error('Room not found');
  }
  res.json(r);
}));

// Create room
router.post('/', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const room = await Room.create(req.body);
    res.status(201).json(room);
    return;
  }
  const r = mockDb.createRoom(req.body);
  res.status(201).json(r);
}));

// Update room
router.put('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!room) {
      res.status(404);
      throw new Error('Room not found');
    }
    res.json(room);
    return;
  }
  const updated = mockDb.updateRoom(req.params.id, req.body);
  if (!updated) {
    res.status(404);
    throw new Error('Room not found');
  }
  res.json(updated);
}));

// Delete room
router.delete('/:id', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      res.status(404);
      throw new Error('Room not found');
    }
    res.json({ message: 'Room removed' });
    return;
  }
  const ok = mockDb.deleteRoom(req.params.id);
  if (!ok) {
    res.status(404);
    throw new Error('Room not found');
  }
  res.json({ message: 'Room removed' });
}));

// Get available rooms for a time slot
router.get('/available/:timeSlot', asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const rooms = await Room.find({ isAvailable: true });
    res.json(rooms);
    return;
  }
  res.json(mockDb.getRooms().filter(r => r.isAvailable !== false));
}));

export const roomRoutes = router;