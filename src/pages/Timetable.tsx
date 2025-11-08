import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Sparkles } from 'lucide-react';
import { generateTimetable } from '@/lib/timetableGenerator';
import { sampleFaculty, sampleCourses, sampleRooms } from '@/lib/sampleData';
import { TimeSlot } from '@/types';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];

const Timetable = () => {
  const [schedule, setSchedule] = useState<TimeSlot[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    toast.loading('Generating timetable...');
    
    setTimeout(() => {
      const result = generateTimetable(sampleFaculty, sampleCourses, sampleRooms);
      setSchedule(result.schedule);
      setIsGenerating(false);
      toast.dismiss();
      toast.success('Timetable generated!');
    }, 1500);
  };

  const getSlotData = (day: string, time: string) => {
    return schedule.find(s => s.day === day && s.time.startsWith(time));
  };

  const handleExport = (format: 'pdf' | 'excel') => {
    toast.success(`Exporting as ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Timetable View</h1>
          <p className="text-muted-foreground">Weekly schedule across all programs</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => handleExport('excel')} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Excel
          </Button>
          <Button onClick={() => handleExport('pdf')} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            PDF
          </Button>
          <Button onClick={handleGenerate} disabled={isGenerating} className="gap-2">
            <Sparkles className="h-4 w-4" />
            Regenerate
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
          <CardDescription>Monday to Friday, 9 AM - 5 PM</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-border bg-muted p-3 text-left font-medium">
                    Time
                  </th>
                  {DAYS.map(day => (
                    <th key={day} className="border border-border bg-muted p-3 text-center font-medium">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TIME_SLOTS.map(time => (
                  <tr key={time}>
                    <td className="border border-border bg-muted p-3 font-medium">
                      {time}
                    </td>
                    {DAYS.map(day => {
                      const slot = getSlotData(day, time);
                      const course = slot ? sampleCourses.find(c => c.id === slot.courseId) : null;
                      const faculty = slot ? sampleFaculty.find(f => f.id === slot.facultyId) : null;
                      const room = slot ? sampleRooms.find(r => r.id === slot.roomId) : null;

                      return (
                        <td key={`${day}-${time}`} className="border border-border p-2">
                          {slot && course ? (
                            <div className="space-y-1 rounded-md bg-card p-2 text-xs hover:bg-accent/50 transition-colors">
                              <p className="font-semibold text-primary">{course.code}</p>
                              <p className="text-foreground">{course.name}</p>
                              <p className="text-muted-foreground">{faculty?.name}</p>
                              <p className="text-muted-foreground">{room?.name}</p>
                            </div>
                          ) : (
                            <div className="h-20 flex items-center justify-center text-muted-foreground text-xs">
                              Free
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Timetable;
