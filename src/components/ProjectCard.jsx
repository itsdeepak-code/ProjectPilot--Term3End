import React from 'react';
import { Link } from 'react-router-dom';
import { useUpvote } from '../hooks/useUpvote';

const ProjectCard = React.memo(({ project }) => {
  const { upvotes, toggleUpvote, loading } = useUpvote(project.id, project.upvotes || 0);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-xl transition-all duration-300 group">
      
      {/* Cover Image Area */}
      <Link to={`/project/${project.id}`} className="block relative aspect-video w-full overflow-hidden bg-slate-100">
        {project.image_url ? (
          <img 
            src={project.image_url} 
            alt={project.title} 
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
             <span className="text-5xl font-black text-slate-200 opacity-50 uppercase tracking-tighter mix-blend-multiply">{project.title.substring(0,2)}</span>
          </div>
        )}
      </Link>

      <div className="p-5 flex-grow flex flex-col">
        <div className="mb-auto">
          {project.target_audience && (
            <span className="inline-block px-2 py-1 mb-3 text-[10px] font-bold tracking-wider text-slate-500 bg-slate-100 rounded uppercase">
              {project.target_audience}
            </span>
          )}
          <Link to={`/project/${project.id}`} className="block">
            <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{project.title}</h3>
            <p className="text-slate-500 text-sm mt-1 line-clamp-2 leading-relaxed">{project.tagline}</p>
          </Link>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-400 font-medium whitespace-nowrap">
            {new Date(project.created_at).toLocaleDateString()}
          </div>
          
          <button 
            onClick={toggleUpvote}
            disabled={loading}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-sm transition-all shadow-sm ${
              upvotes > 0 ? 'bg-orange-50 text-orange-600 border border-orange-200' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>🔥</span>
            <span>{upvotes}</span>
          </button>
        </div>
      </div>
    </div>
  );
});

export default ProjectCard;
