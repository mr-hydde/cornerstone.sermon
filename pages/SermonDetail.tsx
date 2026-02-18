
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sermon } from '../types';

const SermonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [sermon, setSermon] = useState<Sermon | null>(null);
  const [activeTab, setActiveTab] = useState<'summary' | 'devotionals' | 'scriptures' | 'social'>('summary');

  useEffect(() => {
    const savedSermons = JSON.parse(localStorage.getItem('crgm_sermons') || '[]');
    const found = savedSermons.find((s: Sermon) => s.id === id);
    if (found) setSermon(found);
  }, [id]);

  if (!sermon) return <div className="p-20 text-center">Sermon not found. <Link to="/sermons" className="text-brand">Return to library</Link></div>;

  const getEmbedUrl = (source: any) => {
    if (source.type === 'youtube') {
      const vidId = source.url.split('v=')[1]?.split('&')[0] || source.url.split('/').pop();
      return `https://www.youtube.com/embed/${vidId}`;
    }
    return source.url; // Simplified
  };

  const handleDownload = () => {
    const content = `
SERMON: ${sermon.title}
PREACHER: ${sermon.preacher}
DATE: ${sermon.date}

SUMMARY:
${sermon.aiData.summary}

KEY POINTS:
${sermon.aiData.keyPoints.join('\n')}

SCRIPTURES:
${sermon.aiData.scriptures.join('\n')}

DAILY DEVOTIONALS:
${sermon.aiData.devotionals.map(d => `Day ${d.day}: ${d.title}\nVerse: ${d.verse}\n${d.message}\n`).join('\n---\n')}
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sermon.title.replace(/\s+/g, '_')}_Study_Guide.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Video Hero */}
      <div className="bg-slate-900 aspect-video max-h-[70vh] w-full">
        {sermon.videoSource.type === 'upload' ? (
          <video controls className="w-full h-full max-h-[70vh]">
            <source src={sermon.videoSource.url} type="video/mp4" />
          </video>
        ) : (
          <iframe
            className="w-full h-full"
            src={getEmbedUrl(sermon.videoSource)}
            title={sermon.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-sky-50 text-brand px-3 py-1 rounded-full text-sm font-bold">{sermon.date}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600 font-medium">By {sermon.preacher}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6">{sermon.title}</h1>
              <p className="text-slate-600 text-lg leading-relaxed">{sermon.description}</p>
            </div>

            {/* AI Analysis Tabs */}
            <div className="border-b border-slate-200 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <div className="flex gap-8">
                {[
                  { id: 'summary', label: 'Overview & Points' },
                  { id: 'devotionals', label: '7-Day Devotional' },
                  { id: 'scriptures', label: 'Scriptures' },
                  { id: 'social', label: 'Social Highlights' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-4 px-1 text-sm font-bold transition-all border-b-2 ${
                      activeTab === tab.id ? 'border-brand text-brand' : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8 animate-fadeIn">
              {activeTab === 'summary' && (
                <div className="space-y-10">
                  <div className="bg-sky-50 p-8 rounded-3xl border border-sky-100">
                    <h3 className="text-xl font-bold text-sky-900 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      AI Message Summary
                    </h3>
                    <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-line">{sermon.aiData.summary}</p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-6 text-slate-900">Key Takeaways</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {sermon.aiData.keyPoints.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                          <span className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-slate-700 font-medium">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'devotionals' && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-serif font-bold text-slate-900">Spiritual Growth Plan</h3>
                    <span className="text-brand font-bold text-sm bg-sky-50 px-3 py-1 rounded-full uppercase">7 Days of Faith</span>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {sermon.aiData.devotionals.map((dev) => (
                      <div key={dev.day} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-brand transition-colors">
                        <div className="bg-sky-50 px-6 py-4 flex justify-between items-center border-b border-sky-100">
                           <span className="font-bold text-brand uppercase text-xs tracking-widest">Day {dev.day}</span>
                           <span className="text-slate-500 font-serif italic text-sm">{dev.verse}</span>
                        </div>
                        <div className="p-6">
                          <h4 className="text-xl font-bold mb-3 text-slate-900">{dev.title}</h4>
                          <p className="text-slate-600 mb-6 leading-relaxed italic">"{dev.message}"</p>
                          <div className="bg-slate-50 p-4 rounded-xl border-l-4 border-brand">
                             <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">Daily Reflection</h5>
                             <p className="text-slate-700 text-sm font-medium">{dev.reflection}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'scriptures' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sermon.aiData.scriptures.map((scripture, idx) => (
                    <div key={idx} className="bg-sky-50 p-6 rounded-2xl border border-sky-100 flex items-center gap-4">
                      <div className="w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                      </div>
                      <span className="text-lg font-bold text-sky-900">{scripture}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'social' && (
                <div className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['TikTok', 'Instagram Reels', 'YouTube Shorts'].map((platform, i) => (
                       <div key={platform} className="bg-slate-900 text-white p-6 rounded-3xl relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                         </div>
                         <h4 className="text-xl font-bold mb-4 flex items-center">
                           <span className="w-2 h-2 bg-brand rounded-full mr-2"></span>
                           {platform}
                         </h4>
                         <p className="text-slate-400 text-sm italic mb-6">
                           "{i === 0 ? sermon.aiData.socialMediaCaptions.tiktok : i === 1 ? sermon.aiData.socialMediaCaptions.reels : sermon.aiData.socialMediaCaptions.shorts}"
                         </p>
                         <button onClick={() => {
                           navigator.clipboard.writeText(i === 0 ? sermon.aiData.socialMediaCaptions.tiktok : i === 1 ? sermon.aiData.socialMediaCaptions.reels : sermon.aiData.socialMediaCaptions.shorts);
                           alert('Caption copied!');
                         }} className="text-brand font-bold text-sm flex items-center hover:text-white transition-colors">
                           Copy Caption
                           <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                         </button>
                       </div>
                    ))}
                  </div>

                  <div>
                     <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6">Suggested Highlight Clips</h3>
                     <div className="space-y-4">
                        {sermon.aiData.highlightClips.map((clip, idx) => (
                           <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                              <div>
                                 <span className="text-brand font-bold text-xs bg-sky-50 px-2 py-1 rounded uppercase mb-2 inline-block">Recommended Clip {idx + 1}</span>
                                 <h5 className="font-bold text-slate-900 text-lg mb-1">{clip.description}</h5>
                                 <p className="text-slate-500 text-sm">Suggested Timestamp: <span className="text-slate-900 font-mono font-bold">{clip.startTime} - {clip.endTime}</span></p>
                              </div>
                              <div className="flex gap-2">
                                 <button className="bg-sky-50 text-brand px-4 py-2 rounded-xl text-sm font-bold hover:bg-sky-100">Watch Clip</button>
                                 <button className="bg-brand text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:shadow-md">Export Fragment</button>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 space-y-8">
            <div className="bg-sky-50 p-6 rounded-3xl border border-sky-100 shadow-sm">
              <h4 className="font-serif font-bold text-sky-900 text-xl mb-6">Study Resources</h4>
              <div className="space-y-4">
                <button 
                  onClick={handleDownload}
                  className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-sky-100 hover:border-brand transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-sky-50 rounded-lg flex items-center justify-center text-brand">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700 group-hover:text-brand">Download PDF Guide</span>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-sky-100 hover:border-brand transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-sky-50 rounded-lg flex items-center justify-center text-brand">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700 group-hover:text-brand">Sermon Transcript</span>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="relative z-10">
                 <h4 className="font-serif font-bold text-2xl mb-4">Prayer Request?</h4>
                 <p className="text-slate-400 mb-6 text-sm">Our intercessors are ready to pray with you. Send your request confidentially.</p>
                 <Link to="/contact" className="inline-block bg-brand text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-brand transition-all w-full text-center">
                    Submit Request
                 </Link>
               </div>
               <div className="absolute -bottom-10 -right-10 opacity-5">
                  <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SermonDetail;
