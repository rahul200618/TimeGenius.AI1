import { Course } from '../models/course.model.js';
import { Faculty } from '../models/faculty.model.js';
import { Room } from '../models/room.model.js';
import { Timetable } from '../models/timetable.model.js';

const TIME_SLOTS = [
  '09:00-10:00', '10:00-11:00', '11:00-12:00',
  '12:00-13:00', '14:00-15:00', '15:00-16:00',
  '16:00-17:00'
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const generateOptimizedTimetable = async (semester, department, academicYear) => {
  try {
    // Fetch required data
    const courses = await Course.find({ semester, department }).populate('assignedFaculty');
    const faculty = await Faculty.find({}).populate('coursesAssigned');
    const rooms = await Room.find({ isAvailable: true });

    // Initialize schedule
    let schedule = DAYS.map(day => ({
      day,
      slots: TIME_SLOTS.map(time => ({
        time,
        course: null,
        faculty: null,
        room: null
      }))
    }));

    const conflicts = [];

    // Generate schedule
    for (const course of courses) {
      const hoursNeeded = course.hoursPerWeek;
      let hoursScheduled = 0;

      while (hoursScheduled < hoursNeeded) {
        const availableSlot = findAvailableSlot(
          schedule,
          course,
          course.assignedFaculty,
          rooms,
          conflicts
        );

        if (availableSlot) {
          const { day, slot, room } = availableSlot;
          schedule = updateSchedule(
            schedule,
            day,
            slot,
            course,
            course.assignedFaculty,
            room
          );
          hoursScheduled++;
        } else {
          conflicts.push({
            type: 'scheduling',
            description: `Unable to schedule all hours for ${course.name}`,
            entities: [course._id]
          });
          break;
        }
      }
    }

    // Create timetable in database
    const timetable = await Timetable.create({
      semester,
      department,
      academicYear,
      schedule,
      conflicts,
      status: 'draft'
    });

    return timetable;
  } catch (error) {
    throw new Error(`Failed to generate timetable: ${error.message}`);
  }
};

const findAvailableSlot = (schedule, course, faculty, rooms, conflicts) => {
  for (let dayIndex = 0; dayIndex < DAYS.length; dayIndex++) {
    for (let slotIndex = 0; slotIndex < TIME_SLOTS.length; slotIndex++) {
      const currentSlot = schedule[dayIndex].slots[slotIndex];
      
      // Check if slot is empty
      if (currentSlot.course) continue;

      // Check faculty availability
      if (!isFacultyAvailable(schedule, faculty, DAYS[dayIndex], TIME_SLOTS[slotIndex])) {
        continue;
      }

      // Find available room
      const availableRoom = findAvailableRoom(
        schedule,
        rooms,
        DAYS[dayIndex],
        TIME_SLOTS[slotIndex],
        course.requiresLab
      );

      if (availableRoom) {
        return {
          day: DAYS[dayIndex],
          slot: slotIndex,
          room: availableRoom
        };
      }
    }
  }

  return null;
};

const isFacultyAvailable = (schedule, faculty, day, timeSlot) => {
  const daySchedule = schedule.find(d => d.day === day);
  const slot = daySchedule.slots.find(s => s.time === timeSlot);
  
  if (!slot) return false;
  
  return !slot.faculty || slot.faculty._id.toString() !== faculty._id.toString();
};

const findAvailableRoom = (schedule, rooms, day, timeSlot, requiresLab) => {
  return rooms.find(room => {
    if (requiresLab && room.type !== 'Lab') return false;
    
    const daySchedule = schedule.find(d => d.day === day);
    const slot = daySchedule.slots.find(s => s.time === timeSlot);
    
    return !slot.room || slot.room._id.toString() !== room._id.toString();
  });
};

const updateSchedule = (schedule, day, slotIndex, course, faculty, room) => {
  const updatedSchedule = [...schedule];
  const dayIndex = updatedSchedule.findIndex(d => d.day === day);

  updatedSchedule[dayIndex].slots[slotIndex] = {
    ...updatedSchedule[dayIndex].slots[slotIndex],
    course: course._id,
    faculty: faculty._id,
    room: room._id
  };

  return updatedSchedule;
};