import mongoose from 'mongoose';

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  specialization: [String],
  maxHoursPerDay: { type: Number, default: 6 },
  preferences: {
    preferredTimeSlots: [String],
    preferredDays: [String],
  },
  coursesAssigned: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
}, {
  timestamps: true
});

export const Faculty = mongoose.model('Faculty', facultySchema);