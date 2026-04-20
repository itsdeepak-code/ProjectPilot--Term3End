import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjectForm } from '../hooks/useProjectForm';

export default function CreateProject() {
  const navigate = useNavigate();
  const { submitProject, loading, error } = useProjectForm();
  
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    description: '',
    target_audience: '',
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create local preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitProject(formData, imageFile);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 py-12 relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/70 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin shadow-lg shadow-blue-500/20 mb-4"></div>
          <h3 className="text-xl font-bold text-slate-800">Publishing Project...</h3>
          <p className="text-slate-500 text-sm mt-1">Uploading assets and finalizing details.</p>
        </div>
      )}

      <div className="bg-white shadow-xl shadow-slate-200/40 rounded-3xl p-6 sm:p-10 border border-slate-100">
        <div className="mb-8 border-b border-slate-100 pb-6">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Create New Profile</h1>
          <p className="text-slate-500 mt-2">Publish your startup details to PitchDeck Pro and start gathering feedback.</p>
        </div>
        
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm font-medium flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column (Text Details) */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 block">Project Title <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Acme Corp" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 block">Tagline <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="tagline"
                  required
                  value={formData.tagline}
                  onChange={handleChange}
                  placeholder="e.g. Revolutionizing the standard widget" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-900"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 block">Target Audience</label>
                <input 
                  type="text" 
                  name="target_audience"
                  value={formData.target_audience}
                  onChange={handleChange}
                  placeholder="e.g. B2B Enterprise SaaS" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-900"
                />
              </div>
            </div>

            {/* Right Column (Image Upload) */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 block">Cover Image</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors relative group h-[264px]">
                {imagePreview ? (
                  <div className="absolute inset-0 w-full h-full p-2">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-xl shadow-sm" />
                    <button 
                      type="button" 
                      onClick={clearImage}
                      className="absolute top-4 right-4 bg-white/90 text-red-600 p-2 rounded-full shadow-md hover:bg-red-50 transition-colors backdrop-blur-sm"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-sm">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="text-sm text-slate-600">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-semibold text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} ref={fileInputRef} />
                      </label>
                      <p className="pl-1 mt-1 text-slate-500">or drag and drop</p>
                    </div>
                    <p className="text-xs text-slate-400">PNG, JPG, GIF up to 5MB</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block">Detailed Description <span className="text-red-500">*</span></label>
            <textarea 
              name="description"
              required
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain the problem you're solving and how your product works in detail..." 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none text-slate-900"
            ></textarea>
          </div>
          
          <div className="pt-6 flex items-center justify-end gap-4 border-t border-slate-100">
            <button 
              type="button" 
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-8 py-3 rounded-xl font-bold bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0 flex items-center gap-2"
              disabled={loading}
            >
              {loading ? 'Publishing...' : 'Publish Pitch'}
              {!loading && <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
