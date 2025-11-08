import { Faculty, Course, Room } from '@/types';

export const sampleFaculty: Faculty[] = [
  {
    id: 'f1',
    name: 'Dr. Priya Sharma',
    expertise: ['Computer Science', 'AI/ML'],
    maxHours: 20,
    availability: {},
  },
  {
    id: 'f2',
    name: 'Prof. Rajesh Kumar',
    expertise: ['Mathematics', 'Statistics'],
    maxHours: 18,
    availability: {},
  },
  {
    id: 'f3',
    name: 'Dr. Anjali Mehta',
    expertise: ['Physics', 'Electronics'],
    maxHours: 20,
    availability: {},
  },
  {
    id: 'f4',
    name: 'Prof. Vikram Singh',
    expertise: ['Chemistry', 'Environmental Science'],
    maxHours: 18,
    availability: {},
  },
];

export const sampleCourses: Course[] = [
  {
    id: 'c1',
    code: 'CS301',
    name: 'Artificial Intelligence',
    credits: 4,
    type: 'Major',
    facultyId: 'f1',
    requiresLab: true,
  },
  {
    id: 'c2',
    code: 'MA201',
    name: 'Linear Algebra',
    credits: 3,
    type: 'Major',
    facultyId: 'f2',
    requiresLab: false,
  },
  {
    id: 'c3',
    code: 'PH101',
    name: 'Quantum Mechanics',
    credits: 4,
    type: 'Minor',
    facultyId: 'f3',
    requiresLab: true,
  },
  {
    id: 'c4',
    code: 'CS202',
    name: 'Data Structures',
    credits: 4,
    type: 'Major',
    facultyId: 'f1',
    requiresLab: true,
  },
  {
    id: 'c5',
    code: 'MA301',
    name: 'Probability & Statistics',
    credits: 3,
    type: 'Skill-Based',
    facultyId: 'f2',
    requiresLab: false,
  },
  {
    id: 'c6',
    code: 'CH101',
    name: 'Environmental Chemistry',
    credits: 2,
    type: 'Value-Added',
    facultyId: 'f4',
    requiresLab: true,
  },
];

export const sampleRooms: Room[] = [
  {
    id: 'r1',
    name: 'Room A-101',
    capacity: 60,
    type: 'Classroom',
  },
  {
    id: 'r2',
    name: 'Lab B-201',
    capacity: 40,
    type: 'Lab',
  },
  {
    id: 'r3',
    name: 'Room A-102',
    capacity: 50,
    type: 'Classroom',
  },
  {
    id: 'r4',
    name: 'Lab B-202',
    capacity: 35,
    type: 'Lab',
  },
  {
    id: 'r5',
    name: 'Seminar Hall',
    capacity: 100,
    type: 'Seminar Hall',
  },
];
