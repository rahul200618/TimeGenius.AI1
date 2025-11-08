export interface Faculty {
  id: string;
  name: string;
  expertise: string[];
  maxHours: number;
  availability: Record<string, boolean>;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  type: 'Major' | 'Minor' | 'Skill-Based' | 'Ability Enhancement' | 'Value-Added';
  facultyId: string;
  requiresLab: boolean;
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
  type: 'Classroom' | 'Lab' | 'Seminar Hall';
}

export interface TimeSlot {
  day: string;
  time: string;
  courseId: string;
  facultyId: string;
  roomId: string;
}

export interface TimetableEntry {
  id: string;
  course: Course;
  faculty: Faculty;
  room: Room;
  day: string;
  slot: string;
}

export interface AIInsight {
  type: 'success' | 'warning' | 'error';
  message: string;
}
