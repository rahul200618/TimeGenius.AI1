import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  number: { type: String, required: true, unique: true },
  type: { type: String, required: true, enum: ['Classroom', 'Lab', 'Seminar'] },
  capacity: { type: Number, required: true },
  building: { type: String, required: true },
  floor: { type: Number, required: true },
  facilities: [String],
  isAvailable: { type: Boolean, default: true },
  maintenanceSchedule: [{
    date: Date,
    description: String
  }]
}, {
  timestamps: true
});

export const Room = mongoose.model('Room', roomSchema);