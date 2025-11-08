import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { sampleCourses, sampleFaculty } from '@/lib/sampleData';
import { courseApi, facultyApi } from '@/lib/api';
import { toast } from 'sonner';

const Courses = () => {
  const [courses, setCourses] = useState(sampleCourses);
  const [faculty, setFaculty] = useState(sampleFaculty);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    credits: '',
    type: '',
    facultyId: '',
    requiresLab: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
    fetchFaculty();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseApi.getAll();
      setCourses(response.data || sampleCourses);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      toast.error('Failed to load courses');
    }
  };

  const fetchFaculty = async () => {
    try {
      const response = await facultyApi.getAll();
      setFaculty(response.data || sampleFaculty);
    } catch (error) {
      console.error('Failed to fetch faculty:', error);
      toast.error('Failed to load faculty data');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = {
        ...formData,
        credits: parseInt(formData.credits)
      };
      
      await courseApi.create(data);
      toast.success('Course added successfully');
      setShowForm(false);
      setFormData({
        code: '',
        name: '',
        credits: '',
        type: '',
        facultyId: '',
        requiresLab: false
      });
      fetchCourses();
    } catch (error) {
      console.error('Failed to add course:', error);
      toast.error('Failed to add course');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await courseApi.delete(id);
      toast.success('Course removed');
      fetchCourses();
    } catch (error) {
      console.error('Failed to delete course:', error);
      toast.error('Failed to remove course');
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Major': 'bg-primary text-primary-foreground',
      'Minor': 'bg-accent text-accent-foreground',
      'Skill-Based': 'bg-success text-success-foreground',
      'Ability Enhancement': 'bg-warning text-warning-foreground',
      'Value-Added': 'bg-secondary text-secondary-foreground',
    };
    return colors[type] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Course Management</h1>
          <p className="text-muted-foreground">Manage courses across all NEP 2020 categories</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Course
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Course</CardTitle>
            <CardDescription>Enter course details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="code">Course Code</Label>
                <Input 
                  id="code" 
                  placeholder="CS301" 
                  value={formData.code}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Course Name</Label>
                <Input 
                  id="name" 
                  placeholder="Data Structures" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="credits">Credits</Label>
                <Input 
                  id="credits" 
                  type="number" 
                  placeholder="4" 
                  value={formData.credits}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Course Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => handleSelectChange('type', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Major">Major</SelectItem>
                    <SelectItem value="Minor">Minor</SelectItem>
                    <SelectItem value="Skill-Based">Skill-Based</SelectItem>
                    <SelectItem value="Ability Enhancement">Ability Enhancement</SelectItem>
                    <SelectItem value="Value-Added">Value-Added</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="faculty">Assign Faculty</Label>
                <Select 
                  value={formData.facultyId} 
                  onValueChange={(value) => handleSelectChange('facultyId', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select faculty" />
                  </SelectTrigger>
                  <SelectContent>
                    {faculty.map(f => (
                      <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end gap-2">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Saving...' : 'Save'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowForm(false);
                    setFormData({
                      code: '',
                      name: '',
                      credits: '',
                      type: '',
                      facultyId: '',
                      requiresLab: false
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const faculty = sampleFaculty.find(f => f.id === course.facultyId);
          return (
            <Card key={course.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{course.name}</CardTitle>
                    </div>
                    <CardDescription>{course.code}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleDelete(course.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Badge className={getTypeColor(course.type)}>{course.type}</Badge>
                  {course.requiresLab && (
                    <Badge variant="outline">Lab Required</Badge>
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Credits</span>
                    <span className="font-medium">{course.credits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Faculty</span>
                    <span className="font-medium">{faculty?.name || 'Unassigned'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
