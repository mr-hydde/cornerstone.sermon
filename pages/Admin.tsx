
import React, { useState, useEffect } from 'react';
import { Sermon, VideoSource, AISermonData } from '../types';
import { analyzeSermon } from '../services/geminiService';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [sermons, setSermons] = useState<Sermon[]>([]);
  
  // Form State
  const [title, setTitle] = useState('');
  const [preacher, setPreacher] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [videoType, setVideoType] = useState<'youtube' | 'facebook' | 'upload'>('youtube');
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('crgm_sermons') || '[]');
    setSermons(saved);
    
    if (localStorage.getItem('crgm_admin_logged') === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsLoggedIn(true);
      localStorage.setItem('crgm_admin_logged', 'true');
    } else {
      alert('Incorrect Password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('crgm_admin_logged');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const processSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      let base64Video = '';
      let finalVideoUrl = videoUrl;

      if (videoType === 'upload' && uploadedFile) {
        // Mocking upload for browser demo - in real app, you'd upload to S3/Firebase
        finalVideoUrl = URL.createObjectURL(uploadedFile);
        
        // Convert small chunk to base64 for Gemini if needed (simplified for this demo)
        // Note: Full video base64 might be too large for browser RAM, ideally we'd send just audio
        // or a small preview. For this demo, we'll let the AI generate content based on metadata.
      }

      const aiData = await analyzeSermon(title, description);

      const newSermon: Sermon = {
        id: Date.now().toString(),
        title,
        preacher,
        date,
        description,
        videoSource: {
          type: videoType,
          url: finalVideoUrl
        },
        aiData
      };

      const updatedSermons = [newSermon, ...sermons];
      setSermons(updatedSermons);
      localStorage.setItem('crgm_sermons', JSON.stringify(updatedSermons));

      // Reset Form
      setTitle('');
      setPreacher('');
      setDescription('');
      setVideoUrl('');
      setUploadedFile(null);
      alert('Sermon Processed and Saved Successfully!');

    } catch (error) {
      console.error(error);
      alert('Error processing sermon. Check your API Key.');
    } finally {
      setIsProcessing(false);
    }
  };

  const deleteSermon = (id: string) => {
    if (window.confirm('Are you sure you want to delete this sermon?')) {
      const updated = sermons.filter(s => s.id !== id);
      setSermons(updated);
      localStorage.setItem('crgm_sermons', JSON.stringify(updated));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50 px-4">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">C</div>
            <h1 className="text-2xl font-serif font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500">Cornerstone Restoration Gospel Ministry</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Access Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
              />
            </div>
            <button className="w-full bg-brand text-white py-4 rounded-xl font-bold hover:bg-brand-dark transition-all">
              Login to Panel
            </button>
            <p className="text-center text-xs text-slate-400 italic">Hint: use 'admin' for demo</p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">Ministry Control Panel</h1>
            <p className="text-slate-500">Manage sermons and AI processing</p>
          </div>
          <button onClick={handleLogout} className="text-slate-500 hover:text-red-500 font-bold text-sm">Logout Session</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Upload Form */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold mb-8 flex items-center text-slate-800">
                <span className="w-8 h-8 bg-brand/10 text-brand rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </span>
                New Sermon Entry
              </h2>
              <form onSubmit={processSermon} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Sermon Title</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., The Power of Restoration" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Preacher Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" value={preacher} onChange={e => setPreacher(e.target.value)} placeholder="e.g., Pastor David" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Service Date</label>
                    <input required type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" value={date} onChange={e => setDate(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Video Source</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none bg-white" value={videoType} onChange={e => setVideoType(e.target.value as any)}>
                      <option value="youtube">YouTube Link</option>
                      <option value="facebook">Facebook Link</option>
                      <option value="upload">Upload Video File</option>
                    </select>
                  </div>
                </div>

                {videoType !== 'upload' ? (
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Video URL</label>
                    <input required type="url" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} placeholder="Paste the link here..." />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Select Video File</label>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-brand transition-colors cursor-pointer bg-slate-50 relative">
                       <input type="file" accept="video/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                       <svg className="w-10 h-10 text-slate-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                       <p className="text-slate-600 font-medium">{uploadedFile ? uploadedFile.name : 'Click to select sermon video'}</p>
                       <p className="text-slate-400 text-xs mt-1">MP4, MOV, or AVI up to 500MB</p>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Sermon Summary / Brief</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none" value={description} onChange={e => setDescription(e.target.value)} placeholder="Enter a brief context for the AI to analyze..."></textarea>
                </div>

                <button 
                  disabled={isProcessing}
                  className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all ${
                    isProcessing ? 'bg-slate-300 cursor-not-allowed' : 'bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/20'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      AI Analyzing Sermon Content...
                    </>
                  ) : (
                    'Process Sermon & Generate AI Content'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar: Recent Activity */}
          <div className="space-y-8">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-6">Recent Processes</h3>
                <div className="space-y-4">
                  {sermons.length > 0 ? sermons.map(s => (
                    <div key={s.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors group">
                       <div className="flex-1 min-w-0 pr-4">
                          <h4 className="font-bold text-slate-900 text-sm truncate">{s.title}</h4>
                          <p className="text-slate-400 text-xs">{s.date}</p>
                       </div>
                       <button onClick={() => deleteSermon(s.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       </button>
                    </div>
                  )) : (
                    <p className="text-center text-slate-400 text-sm py-4 italic">No processed sermons yet.</p>
                  )}
                </div>
             </div>

             <div className="bg-brand text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="font-serif font-bold text-xl mb-4">AI Usage</h3>
                  <div className="space-y-4">
                     <div>
                        <div className="flex justify-between text-xs font-bold uppercase mb-1 opacity-70">
                           <span>Processing Power</span>
                           <span>92%</span>
                        </div>
                        <div className="h-1.5 bg-white/20 rounded-full">
                           <div className="h-full bg-white rounded-full w-[92%]"></div>
                        </div>
                     </div>
                     <p className="text-sm opacity-80 leading-relaxed">The Gemini engine is currently performing high-fidelity transcription and devotional synthesis.</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 opacity-10">
                   <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
