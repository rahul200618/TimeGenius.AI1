import { Faculty, Course, Room, TimeSlot, AIInsight } from '@/types';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'];

export interface TimetableResult {
  schedule: TimeSlot[];
  insights: AIInsight[];
  conflicts: string[];
}

export function generateTimetable(
  faculty: Faculty[],
  courses: Course[],
  rooms: Room[]
): TimetableResult {
  const schedule: TimeSlot[] = [];
  const insights: AIInsight[] = [];
  const conflicts: string[] = [];
  
  // Track usage
  const facultySchedule = new Map<string, Set<string>>();
  const roomSchedule = new Map<string, Set<string>>();
  const facultyHours = new Map<string, number>();
  
  // Initialize tracking
  faculty.forEach(f => {
    facultySchedule.set(f.id, new Set());
    facultyHours.set(f.id, 0);
  });
  rooms.forEach(r => roomSchedule.set(r.id, new Set()));
  
  // Sort courses by credits (higher first) for better allocation
  const sortedCourses = [...courses].sort((a, b) => b.credits - a.credits);
  
  // Attempt to schedule each course
  for (const course of sortedCourses) {
    const assignedFaculty = faculty.find(f => f.id === course.facultyId);
    if (!assignedFaculty) {
      conflicts.push(`No faculty assigned for course: ${course.name}`);
      continue;
    }
    
    // Determine how many slots needed based on credits
    const slotsNeeded = Math.min(course.credits * 2, 6); // Max 6 slots per week
    let slotsAssigned = 0;
    
    // Find suitable room
    const suitableRooms = rooms.filter(r => 
      course.requiresLab ? r.type === 'Lab' : r.type !== 'Lab'
    );
    
    if (suitableRooms.length === 0) {
      conflicts.push(`No suitable room for course: ${course.name}`);
      continue;
    }
    
    // Try to assign slots
    for (const day of DAYS) {
      if (slotsAssigned >= slotsNeeded) break;
      
      for (const slot of TIME_SLOTS) {
        if (slotsAssigned >= slotsNeeded) break;
        
        const timeKey = `${day}-${slot}`;
        
        // Check faculty availability
        if (!facultySchedule.get(assignedFaculty.id)?.has(timeKey)) {
          // Try to find available room
          const availableRoom = suitableRooms.find(room => 
            !roomSchedule.get(room.id)?.has(timeKey)
          );
          
          if (availableRoom) {
            // Check faculty workload
            const currentHours = facultyHours.get(assignedFaculty.id) || 0;
            if (currentHours < assignedFaculty.maxHours) {
              // Assign the slot
              schedule.push({
                day,
                time: slot,
                courseId: course.id,
                facultyId: assignedFaculty.id,
                roomId: availableRoom.id,
              });
              
              facultySchedule.get(assignedFaculty.id)?.add(timeKey);
              roomSchedule.get(availableRoom.id)?.add(timeKey);
              facultyHours.set(assignedFaculty.id, currentHours + 1);
              slotsAssigned++;
            }
          }
        }
      }
    }
    
    if (slotsAssigned < slotsNeeded) {
      conflicts.push(`Could not fully schedule course: ${course.name} (${slotsAssigned}/${slotsNeeded} slots)`);
    }
  }
  
  // Generate insights
  const overloadedFaculty = faculty.filter(f => 
    (facultyHours.get(f.id) || 0) > f.maxHours * 0.9
  );
  
  if (overloadedFaculty.length > 0) {
    insights.push({
      type: 'warning',
      message: `${overloadedFaculty.length} faculty member(s) near workload limit`,
    });
  } else {
    insights.push({
      type: 'success',
      message: 'All faculty within workload limits',
    });
  }
  
  if (conflicts.length === 0) {
    insights.push({
      type: 'success',
      message: 'No scheduling conflicts detected',
    });
  } else {
    insights.push({
      type: 'error',
      message: `${conflicts.length} conflict(s) found`,
    });
  }
  
  const roomUtilization = (schedule.length / (rooms.length * DAYS.length * TIME_SLOTS.length)) * 100;
  insights.push({
    type: roomUtilization > 80 ? 'warning' : 'success',
    message: `Room utilization: ${roomUtilization.toFixed(1)}%`,
  });
  
  return { schedule, insights, conflicts };
}
