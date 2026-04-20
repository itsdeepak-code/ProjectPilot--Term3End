import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';
import ProjectCard from '../components/ProjectCard';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('projects');
  
  const [myProjects, setMyProjects] = useState([]);
  const [myRoasts, setMyRoasts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const [projRes, roastRes] = await Promise.all([
          supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
          supabase.from('feedback').select('*, projects(title)').eq('user_id', user.id).order('created_at', { ascending: false })
        ]);

        if (projRes.error) throw projRes.error;
        if (roastRes.error) throw roastRes.error;

        setMyProjects(projRes.data);
        setMyRoasts(roastRes.data);
      } catch (err) {
        toast.error("Failed to load profile data.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [user]);

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project? This cannot be undone.")) return;
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      
      setMyProjects(prev => prev.filter(p => p.id !== id));
      toast.success("Project deleted successfully");
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!user) {
    return <div className="p-10 text-center">Please log in to view your profile.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      
      <div className="flex flex-col md:flex-row items-center gap-6 mb-10 pb-10 border-b border-slate-100">
        <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg shadow-blue-500/30">
          {user.email.substring(0,2).toUpperCase()}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold text-slate-900">{user.email}</h1>
          <p className="text-slate-500 font-medium">Joined PitchDeck Pro User</p>
          <div className="mt-4 flex gap-3 justify-center md:justify-start">
             <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 flex flex-col items-center">
               <span className="text-lg font-black text-slate-800">{myProjects.length}</span>
               <span className="text-[10px] uppercase font-bold text-slate-400">Projects</span>
             </div>
             <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 flex flex-col items-center">
               <span className="text-lg font-black text-slate-800">{myRoasts.length}</span>
               <span className="text-[10px] uppercase font-bold text-slate-400">Roasts</span>
             </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 border-b border-slate-200 mb-8">
        <button 
          onClick={() => setActiveTab('projects')}
          className={`pb-4 px-2 font-bold text-sm transition-colors relative ${activeTab === 'projects' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
        >
          My Submissions
          {activeTab === 'projects' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></div>}
        </button>
        <button 
          onClick={() => setActiveTab('roasts')}
          className={`pb-4 px-2 font-bold text-sm transition-colors relative ${activeTab === 'roasts' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
        >
          My Feedback
          {activeTab === 'roasts' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></div>}
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-10"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>
      ) : activeTab === 'projects' ? (
        myProjects.length === 0 ? (
           <div className="text-slate-500 text-center py-10 bg-slate-50 rounded-2xl border border-slate-100">You haven't posted any projects yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProjects.map(proj => (
              <div key={proj.id} className="relative group">
                <ProjectCard project={proj} />
                <button 
                  onClick={() => handleDeleteProject(proj.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm shadow-md text-red-500 hover:text-red-700 p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Project"
                >
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))}
          </div>
        )
      ) : (
        myRoasts.length === 0 ? (
          <div className="text-slate-500 text-center py-10 bg-slate-50 rounded-2xl border border-slate-100">You haven't roasted any projects yet.</div>
        ) : (
          <div className="space-y-4">
            {myRoasts.map(roast => (
              <div key={roast.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 justify-between">
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">On: {roast.projects?.title || 'Unknown Project'}</p>
                   <p className="text-slate-800">{roast.comment}</p>
                   <p className="text-xs text-slate-400 mt-3">{new Date(roast.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0 items-start">
                   <div className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-black">UI: {roast.rating_ui_ux}</div>
                   <div className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-black">Fit: {roast.rating_market_fit}</div>
                   <div className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-black">Price: {roast.rating_pricing}</div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
