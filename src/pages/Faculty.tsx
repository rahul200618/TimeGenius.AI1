import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { sampleFaculty } from '@/lib/sampleData';
import { facultyApi } from '@/lib/api';
import { toast } from 'sonner';

const Faculty = () => {
  const [faculty, setFaculty] = useState(sampleFaculty);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    expertise: '',
    maxHours: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await facultyApi.getAll();
      setFaculty(response.data || sampleFaculty); // Fallback to sample data if API fails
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = {
        ...formData,
        expertise: formData.expertise.split(',').map(e => e.trim()),
        maxHours: parseInt(formData.maxHours)
      };
      
      await facultyApi.create(data);
      toast.success('Faculty member added successfully');
      setShowForm(false);
      setFormData({ name: '', expertise: '', maxHours: '' });
      fetchFaculty();
    } catch (error) {
      console.error('Failed to add faculty:', error);
      toast.error('Failed to add faculty member');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await facultyApi.delete(id);
      toast.success('Faculty member removed');
      fetchFaculty();
    } catch (error) {
      console.error('Failed to delete faculty:', error);
      toast.error('Failed to remove faculty member');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Faculty Management</h1>
          <p className="text-muted-foreground">Manage faculty members and their availability</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Faculty
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Faculty</CardTitle>
            <CardDescription>Enter faculty member details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  placeholder="Dr. John Doe" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expertise">Expertise</Label>
                <Input 
                  id="expertise" 
                  placeholder="Computer Science, AI" 
                  value={formData.expertise}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxHours">Max Hours/Week</Label>
                <Input 
                  id="maxHours" 
                  type="number" 
                  placeholder="20" 
                  value={formData.maxHours}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="flex items-end gap-2">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Saving...' : 'Save'}
                </Button>
                <Button type="button" variant="outline" onClick={() => {
                  setShowForm(false);
                  setFormData({ name: '', expertise: '', maxHours: '' });
                }}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {faculty.map((member) => (
          <Card key={member.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>Faculty ID: {member.id}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleDelete(member.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2">Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((exp, index) => (
                    <Badge key={index} variant="secondary">
                      {exp}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Max Hours/Week</span>
                <span className="font-medium">{member.maxHours} hours</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Faculty;
