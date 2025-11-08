import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
  semester: { type: Number, required: true },
  department: { type: String, required: true },
  academicYear: { type: String, required: true },
  schedule: [{
    day: { type: String, required: true },
    slots: [{
      time: { type: String, required: true },
      course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
      },
      faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Faculty'
      },
      room: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room'
      }
    }]
  }],
  conflicts: [{
    type: { type: String },
    description: String,
    entities: [mongoose.Schema.Types.Mixed]
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  }
}, {
  timestamps: true
});

export const Timetable = mongoose.model('Timetable', timetableSchema);