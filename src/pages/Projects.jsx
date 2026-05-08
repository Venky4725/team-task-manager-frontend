import { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Plus, Edit, Trash2, Users, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchProjects();
    if (user?.role === 'admin') {
      fetchAllUsers();
    }
  }, [user]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/projects');
      setProjects(response.data);
    } catch (error) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const response = await axios.get('/api/users');
      setAllUsers(response.data);
    } catch (error) {
      console.error('Failed to load users');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        await axios.put(`/api/projects/${editingId}`, formData);
        toast.success('Project updated successfully');
      } else {
        await axios.post('/api/projects', formData);
        toast.success('Project created successfully');
      }
      
      setShowModal(false);
      setFormData({ name: '', description: '' });
      setEditingId(null);
      fetchProjects();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (project) => {
    setFormData({ name: project.name, description: project.description || '' });
    setEditingId(project.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    
    try {
      await axios.delete(`/api/projects/${id}`);
      toast.success('Project deleted successfully');
      fetchProjects();
    } catch (error) {
      toast.error('Failed to delete project');
    }
  };

  const handleAddMember = (project) => {
    setSelectedProject(project);
    setSelectedUserId('');
    setShowMemberModal(true);
  };

  const handleAddMemberSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedUserId) {
      toast.error('Please select a user');
      return;
    }

    // Check if user is already a member
    const isAlreadyMember = selectedProject.members.some(
      member => member.id === parseInt(selectedUserId)
    );

    if (isAlreadyMember) {
      toast.error('User is already a member of this project');
      return;
    }

    try {
      await axios.post(`/api/projects/${selectedProject.id}/members`, {
        user_id: parseInt(selectedUserId)
      });
      toast.success('Member added successfully');
      setShowMemberModal(false);
      setSelectedProject(null);
      setSelectedUserId('');
      fetchProjects();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to add member');
    }
  };

  const canModify = user?.role === 'admin';

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-slate-400">Manage your team projects</p>
        </div>
        {canModify && (
          <button
            onClick={() => {
              setFormData({ name: '', description: '' });
              setEditingId(null);
              setShowModal(true);
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            New Project
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="card hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-white">{project.name}</h3>
              {canModify && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="p-2 text-slate-400 hover:text-primary hover:bg-slate-700 rounded-lg transition-all"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 text-slate-400 hover:text-danger hover:bg-slate-700 rounded-lg transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              )}
            </div>
            
            <p className="text-slate-400 mb-4 line-clamp-2">
              {project.description || 'No description'}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Users size={16} />
                <span>{project.members?.length || 0} members</span>
              </div>
              
              {canModify && (
                <button
                  onClick={() => handleAddMember(project)}
                  className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                  title="Add Member"
                >
                  <UserPlus size={16} />
                  <span>Add</span>
                </button>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-700 text-xs text-slate-500">
              Created {new Date(project.created_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-slate-400">No projects found. Create your first project!</p>
        </div>
      )}

      {/* Create/Edit Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingId ? 'Edit Project' : 'New Project'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  rows="3"
                />
              </div>
              
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingId(null);
                    setFormData({ name: '', description: '' });
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showMemberModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full">
            <h2 className="text-2xl font-bold text-white mb-2">
              Add Member to Project
            </h2>
            <p className="text-slate-400 mb-6">
              {selectedProject?.name}
            </p>
            
            <form onSubmit={handleAddMemberSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Select User
                </label>
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="input"
                  required
                >
                  <option value="">Choose a user...</option>
                  {allUsers
                    .filter(u => !selectedProject?.members.some(m => m.id === u.id))
                    .map(user => (
                      <option key={user.id} value={user.id}>
                        {user.name} ({user.email}) - {user.role}
                      </option>
                    ))}
                </select>
                
                {selectedProject?.members.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm text-slate-400 mb-2">Current Members:</p>
                    <div className="space-y-1">
                      {selectedProject.members.map(member => (
                        <div key={member.id} className="text-sm text-slate-300 flex items-center gap-2">
                          <Users size={14} />
                          {member.name} ({member.role})
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">
                  Add Member
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowMemberModal(false);
                    setSelectedProject(null);
                    setSelectedUserId('');
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
