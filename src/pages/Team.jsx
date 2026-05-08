import { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Users, Mail, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const Team = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/projects');
      setProjects(response.data);
    } catch (error) {
      toast.error('Failed to load team data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Team Members</h1>
        <p className="text-slate-400">View team members across all projects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-700">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                <p className="text-sm text-slate-400">{project.members?.length || 0} members</p>
              </div>
            </div>

            <div className="space-y-3">
              {project.members && project.members.length > 0 ? (
                project.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{member.name}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Mail size={14} />
                        <span className="truncate">{member.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-slate-900 rounded text-xs">
                      <Shield size={12} className={member.role === 'admin' ? 'text-primary' : 'text-slate-400'} />
                      <span className={member.role === 'admin' ? 'text-primary' : 'text-slate-400'}>
                        {member.role}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-400 py-4">No members in this project</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="card text-center py-12">
          <Users size={48} className="mx-auto text-slate-600 mb-4" />
          <p className="text-slate-400">No projects found</p>
        </div>
      )}
    </div>
  );
};

export default Team;
