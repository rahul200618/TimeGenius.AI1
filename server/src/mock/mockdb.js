import { randomUUID } from 'crypto';

const faculties = [];
const courses = [];
const rooms = [];
const timetables = [];

export const mockDb = {
  // Faculty
  getFaculty: () => faculties,
  getFacultyById: (id) => faculties.find(f => f.id === id),
  createFaculty: (data) => {
    const item = { id: randomUUID(), ...data };
    faculties.push(item);
    return item;
  },
  updateFaculty: (id, data) => {
    const idx = faculties.findIndex(f => f.id === id);
    if (idx === -1) return null;
    faculties[idx] = { ...faculties[idx], ...data };
    return faculties[idx];
  },
  deleteFaculty: (id) => {
    const idx = faculties.findIndex(f => f.id === id);
    if (idx === -1) return false;
    faculties.splice(idx,1);
    return true;
  },
  // Courses
  getCourses: () => courses,
  getCourseById: (id) => courses.find(c => c.id === id),
  createCourse: (data) => {
    const item = { id: randomUUID(), ...data };
    courses.push(item);
    return item;
  },
  updateCourse: (id, data) => {
    const idx = courses.findIndex(c => c.id === id);
    if (idx === -1) return null;
    courses[idx] = { ...courses[idx], ...data };
    return courses[idx];
  },
  deleteCourse: (id) => {
    const idx = courses.findIndex(c => c.id === id);
    if (idx === -1) return false;
    courses.splice(idx,1);
    return true;
  },
  // Rooms
  getRooms: () => rooms,
  getRoomById: (id) => rooms.find(r => r.id === id),
  createRoom: (data) => {
    const item = { id: randomUUID(), ...data };
    rooms.push(item);
    return item;
  },
  updateRoom: (id, data) => {
    const idx = rooms.findIndex(r => r.id === id);
    if (idx === -1) return null;
    rooms[idx] = { ...rooms[idx], ...data };
    return rooms[idx];
  },
  deleteRoom: (id) => {
    const idx = rooms.findIndex(r => r.id === id);
    if (idx === -1) return false;
    rooms.splice(idx,1);
    return true;
  },
  // Timetables
  getTimetables: () => timetables,
  getTimetableById: (id) => timetables.find(t => t.id === id),
  createTimetable: (data) => {
    const item = { id: randomUUID(), ...data };
    timetables.push(item);
    return item;
  },
  updateTimetable: (id, data) => {
    const idx = timetables.findIndex(t => t.id === id);
    if (idx === -1) return null;
    timetables[idx] = { ...timetables[idx], ...data };
    return timetables[idx];
  },
  deleteTimetable: (id) => {
    const idx = timetables.findIndex(t => t.id === id);
    if (idx === -1) return false;
    timetables.splice(idx,1);
    return true;
  }
};
