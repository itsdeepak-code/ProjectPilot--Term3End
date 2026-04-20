import { useState, useEffect, useMemo } from 'react';
import { supabase } from '../services/supabase';
import ProjectCard from '../components/ProjectCard';
import SkeletonFeed from '../components/SkeletonFeed';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('upvotes', { ascending: false });
          
        if (error) throw error;
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    if (!searchQuery) return projects;
    const lowerQuery = searchQuery.toLowerCase();
    
    return projects.filter(project => {
      const titleMatch = project.title?.toLowerCase().includes(lowerQuery);
      const categoryMatch = project.target_audience?.toLowerCase().includes(lowerQuery);
      return titleMatch || categoryMatch;
    });
  }, [projects, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in duration-500">
      
      {/* Search Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">Discover Ideas</h1>
        <p className="text-lg text-slate-500">Roast the latest startup pitches or find inspiration for your next big thing.</p>
        
        <div className="relative max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search by title or target audience..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm text-slate-900 text-base"
          />
        </div>
      </div>

      {/* Main Grid Feed */}
      {loading ? (
        <SkeletonFeed />
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 border border-slate-100 border-dashed rounded-3xl max-w-2xl mx-auto">
          <span className="text-4xl mb-4 block">🔍</span>
          <h3 className="text-xl font-bold text-slate-800">No projects found.</h3>
          <p className="text-slate-500 mt-2">Try adjusting your search terms or be the first to post something in this category!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
