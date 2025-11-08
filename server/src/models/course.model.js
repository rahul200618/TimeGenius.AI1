import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  credits: { type: Number, required: true },
  type: { type: String, required: true, enum: ['Major', 'Minor', 'Elective'] },
  semester: { type: Number, required: true },
  department: { type: String, required: true },
  requiresLab: { type: Boolean, default: false },
  hoursPerWeek: { type: Number, required: true },
  prerequisites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }],
  assignedFaculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty'
  }
}, {
  timestamps: true
});

export const Course = mongoose.model('Course', courseSchema);