import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, BookOpen, Building, Calendar, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { generateTimetable } from '@/lib/timetableGenerator';
import { sampleFaculty, sampleCourses, sampleRooms } from '@/lib/sampleData';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { MotionCard, MotionIcon, MotionValue } from '@/components/ui/motion-card';
import { StaggerContainer, StaggerItem } from '@/components/ui/stagger-container';
import { MotionCard, MotionIcon, MotionValue } from '@/components/ui/motion-card';
import { StaggerContainer, StaggerItem } from '@/components/ui/stagger-container';

const Dashboard = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [insights, setInsights] = useState<any[]>([]);

  const handleGenerateTimetable = () => {
    setIsGenerating(true);
    toast.loading('Generating optimized timetable...');
    
    setTimeout(() => {
      const result = generateTimetable(sampleFaculty, sampleCourses, sampleRooms);
      setInsights(result.insights);
      setIsGenerating(false);
      toast.dismiss();
      
      if (result.conflicts.length === 0) {
        toast.success('Timetable generated successfully!');
      } else {
        toast.warning(`Timetable generated with ${result.conflicts.length} conflicts`);
      }
    }, 2000);
  };

  const stats = [
    {
      title: 'Total Faculty',
      value: sampleFaculty.length,
      icon: Users,
      color: 'text-primary',
    },
    {
      title: 'Total Courses',
      value: sampleCourses.length,
      icon: BookOpen,
      color: 'text-accent',
    },
    {
      title: 'Total Rooms',
      value: sampleRooms.length,
      icon: Building,
      color: 'text-success',
    },
    {
      title: 'Schedules',
      value: insights.length > 0 ? 1 : 0,
      icon: Calendar,
      color: 'text-warning',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">AI-Powered Timetable Generation System</p>
        </div>
        <Button onClick={handleGenerateTimetable} disabled={isGenerating} size="lg" className="gap-2">
          <Sparkles className="h-4 w-4" />
          {isGenerating ? 'Generating...' : 'Generate Timetable'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {insights.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>
              Analysis of the generated timetable
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg border"
              >
                {insight.type === 'success' && (
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                )}
                {insight.type === 'warning' && (
                  <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                )}
                {insight.type === 'error' && (
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                )}
                <p className="text-sm">{insight.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>Overview of system data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Major Courses</span>
              <span className="font-medium">
                {sampleCourses.filter(c => c.type === 'Major').length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Labs Required</span>
              <span className="font-medium">
                {sampleCourses.filter(c => c.requiresLab).length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Credits</span>
              <span className="font-medium">
                {sampleCourses.reduce((sum, c) => sum + c.credits, 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Available Classrooms</span>
              <span className="font-medium">
                {sampleRooms.filter(r => r.type === 'Classroom').length}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Features</CardTitle>
            <CardDescription>NEP 2020 Compliance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Multidisciplinary course support</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Faculty workload optimization</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Conflict-free scheduling</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Room utilization tracking</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
