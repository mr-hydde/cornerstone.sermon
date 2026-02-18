
import React, { useState, useEffect } from 'react';
import { Sermon } from '../types';
import { Link } from 'react-router-dom';

const Sermons: React.FC = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedSermons = JSON.parse(localStorage.getItem('crgm_sermons') || '[]');
    setSermons(savedSermons);
    setLoading(false);
  }, []);

  const filteredSermons = sermons.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.preacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-20 bg-white">
      {/* Header */}
      <div className="bg-sky-50 py-16 px-4 mb-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-serif font-bold text-sky-900 mb-4">Sermon Library</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Rewatch, study, and share the Word of God from our pulpit to your heart.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Filters */}
        <div className="mb-10 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search by title or preacher..."
              className="pl-10 pr-4 py-3 w-full rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select className="px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand outline-none bg-white">
            <option>All Dates</option>
            <option>Last 30 Days</option>
            <option>Last Year</option>
          </select>
        </div>

        {/* List */}
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[1,2,3].map(i => (
               <div key={i} className="animate-pulse bg-slate-100 h-80 rounded-2xl"></div>
             ))}
           </div>
        ) : filteredSermons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSermons.map((sermon) => (
              <Link 
                key={sermon.id} 
                to={`/sermons/${sermon.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
              >
                <div className="aspect-video relative bg-slate-200 overflow-hidden">
                  <img 
                    src={sermon.thumbnail || `https://picsum.photos/seed/${sermon.id}/800/450`} 
                    alt={sermon.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-brand">
                       <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615l-4.695 4.502c-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335l-4.695-4.502c-0.408-0.418-0.436-1.17 0-1.615z" transform="rotate(-90 10 10)" /></svg>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-slate-400 text-xs mb-3 font-semibold uppercase tracking-wider">
                    <span className="bg-sky-50 text-brand px-2 py-1 rounded mr-3">{sermon.date}</span>
                    <span>By {sermon.preacher}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-brand transition-colors line-clamp-1">{sermon.title}</h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {sermon.aiData.summary}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-400">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {sermon.aiData.devotionals.length} Days Devotional
                    </span>
                    <span className="text-brand">Open AI Study Guide →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <svg className="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-slate-900">No sermons found</h3>
            <p className="mt-1 text-slate-500">Try adjusting your search or stay tuned for updates.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sermons;
