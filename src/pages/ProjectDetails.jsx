import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

export default function ProjectDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  
  const [project, setProject] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    rating_ui_ux: 3,
    rating_market_fit: 3,
    rating_pricing: 3,
    comment: ''
  });

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const [projectRes, feedbackRes] = await Promise.all([
          supabase.from('projects').select('*').eq('id', id).single(),
          supabase.from('feedback').select('*').eq('project_id', id).order('created_at', { ascending: false })
        ]);

        if (projectRes.error) throw projectRes.error;
        if (feedbackRes.error) throw feedbackRes.error;

        setProject(projectRes.data);
        setFeedbacks(feedbackRes.data);
      } catch (err) {
        setError("Error loading project details. It may not exist.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDetails();
  }, [id]);

  const handleSliderChange = (e) => {
    setFormData({ ...formData, [e.target.name]: parseInt(e.target.value) });
  };

  const handleRoastSubmit = async (e) => {
    e.preventDefault();
    if (!user) return setError("You must be logged in to leave feedback.");
    if (!formData.comment.trim()) return setError("Please write a comment.");

    setSubmitting(true);
    setError(null);

    const payload = {
      project_id: id,
      user_id: user.id,
      ...formData
    };

    try {
      const { data, error: insertError } = await supabase
        .from('feedback')
        .insert([payload])
        .select();

      if (insertError) throw insertError;

      // Optimistic Local State Update
      setFeedbacks([data[0], ...feedbacks]);
      
      // Reset form
      setFormData({ rating_ui_ux: 3, rating_market_fit: 3, rating_pricing: 3, comment: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="max-w-5xl mx-auto p-8 py-20 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-500 mb-6">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{error}</h2>
        <Link to="/dashboard" className="text-blue-600 font-medium hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <Link to="/dashboard" className="text-slate-500 hover:text-slate-900 font-medium flex items-center gap-2 mb-6 w-fit transition-colors group">
        <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Back to Dashboard
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* LEFT COLUMN: Project Details (40% width on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-hidden sticky top-24">
            
            {project.image_url ? (
              <div className="aspect-[4/3] w-full rounded-2xl bg-slate-100 mb-6 overflow-hidden">
                <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-blue-50 to-slate-100 mb-6 flex items-center justify-center">
                <span className="text-slate-400 font-medium">No cover image</span>
              </div>
            )}
            
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{project.title}</h1>
            <p className="text-lg text-blue-600 font-medium mt-2">{project.tagline}</p>
            
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description</h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{project.description}</p>
              </div>
              
              {project.target_audience && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Audience</h3>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-700">
                    {project.target_audience}
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
              <span>Published {new Date(project.created_at).toLocaleDateString()}</span>
              {project.upvotes > 0 && <span className="font-medium text-slate-900 bg-slate-100 px-3 py-1 rounded-full">{project.upvotes} Upvotes</span>}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Feedback & form (60% width on desktop) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* THE ROAST FORM */}
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-inner border border-slate-200/60 relative">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Leave a Roast <span className="text-xl">🔥</span></h2>
            <p className="text-slate-500 text-sm mb-6">Drop your honest feedback. Rate the metrics and leave actionable advice.</p>
            
            {error && <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">{error}</div>}
            
            <form onSubmit={handleRoastSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* 3 Unified Sliders */}
                {[
                  { id: 'rating_ui_ux', label: 'UI/UX Design', color: 'blue' },
                  { id: 'rating_market_fit', label: 'Market Fit', color: 'green' },
                  { id: 'rating_pricing', label: 'Pricing Model', color: 'purple' }
                ].map(metric => (
                  <div key={metric.id} className="space-y-2 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">{metric.label}</label>
                      <span className={`text-sm font-black text-${metric.color}-600 bg-${metric.color}-50 px-2 py-0.5 rounded`}>
                        {formData[metric.id]}
                      </span>
                    </div>
                    <input 
                      type="range" 
                      name={metric.id}
                      min="1" max="5" step="1"
                      value={formData[metric.id]}
                      onChange={handleSliderChange}
                      className="w-full mt-2 accent-slate-900" 
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                      <span>Poor</span>
                      <span>Great</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-2">
                <textarea 
                  name="comment"
                  value={formData.comment}
                  onChange={(e) => setFormData({...formData, comment: e.target.value})}
                  rows="4"
                  placeholder="What's your honest take on this project...?" 
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all placeholder:text-slate-400 resize-none shadow-sm text-slate-900"
                ></textarea>
              </div>
              
              <div className="flex justify-end">
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="px-8 py-3 rounded-full font-bold bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-0.5 transition-all disabled:opacity-70 flex items-center justify-center min-w-[140px]"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : 'Submit Roast'}
                </button>
              </div>
            </form>
          </div>

          {/* FEEDBACK LIST */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              Recent Activity 
              <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">{feedbacks.length}</span>
            </h3>
            
            {feedbacks.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 border border-slate-100 border-dashed rounded-3xl">
                <span className="text-4xl mb-3 block">👻</span>
                <h4 className="text-slate-700 font-medium">No roasts yet...</h4>
                <p className="text-slate-400 text-sm mt-1">Be the first to leave feedback on this project!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {feedbacks.map(fb => (
                  <div key={fb.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-slate-100 flex items-center justify-center font-bold text-slate-500 uppercase flex-shrink-0">
                          {fb.user_id.substring(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">User_{fb.user_id.substring(0, 4)}</p>
                          <p className="text-xs text-slate-500">{new Date(fb.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                         <div className="flex flex-col items-center px-3 py-1 bg-blue-50 rounded-lg">
                           <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">UI</span>
                           <span className="text-sm font-black text-blue-700">{fb.rating_ui_ux}</span>
                         </div>
                         <div className="flex flex-col items-center px-3 py-1 bg-green-50 rounded-lg">
                           <span className="text-[10px] font-bold text-green-400 uppercase tracking-wider">Fit</span>
                           <span className="text-sm font-black text-green-700">{fb.rating_market_fit}</span>
                         </div>
                         <div className="flex flex-col items-center px-3 py-1 bg-purple-50 rounded-lg">
                           <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Pricing</span>
                           <span className="text-sm font-black text-purple-700">{fb.rating_pricing}</span>
                         </div>
                      </div>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">{fb.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
