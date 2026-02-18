
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark to-brand opacity-90 z-0"></div>
        <img 
          src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=2000" 
          alt="Church" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay z-[-1]"
        />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            The Word of God,<br /><span className="text-sky-200">Restored & Reveled</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-sky-50 max-w-3xl mx-auto font-light leading-relaxed">
            Access our sermon library and spiritual resources to grow your faith journey with Cornerstone Restoration Gospel Ministry.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/sermons" 
              className="bg-white text-brand px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-50 transition-all shadow-lg"
            >
              Browse Sermons
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
            >
              Visit Us in Ukunda
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Sermons Teaser */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-brand font-bold uppercase tracking-widest text-sm mb-2 block">Our Message</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Latest Teachings</h2>
            </div>
            <Link to="/sermons" className="text-brand font-semibold hover:underline mt-4 md:mt-0">View all sermons →</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
                <div className="h-56 relative bg-slate-200 overflow-hidden">
                  <img src={`https://picsum.photos/id/${i + 20}/800/600`} alt="Sermon" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-brand shadow-sm">
                    SERMON
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-slate-400 text-sm mb-2 block font-medium">October {12 + i}, 2024</span>
                  <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-brand transition-colors">The Foundation of Faith</h3>
                  <p className="text-slate-600 mb-6 line-clamp-2">Exploring the spiritual pillars that sustain us through life's deepest trials and tribulations.</p>
                  <Link to={`/sermons`} className="inline-flex items-center text-brand font-bold">
                    Watch Now
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Promo Section */}
      <section className="py-20 px-4 bg-sky-50">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-xl border border-sky-100 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-serif font-bold mb-6">AI-Powered Ministry</h2>
            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
              Our platform uses advanced AI to transcribe sermons, generate devotionals, and create social media highlights automatically. Empower your ministry with smart tools.
            </p>
            <Link to="/admin" className="bg-brand text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-colors inline-block">
              Open Admin Dashboard
            </Link>
          </div>
          <div className="flex-1 relative">
            <div className="bg-sky-100 rounded-2xl w-full h-64 md:h-80 flex items-center justify-center p-8 overflow-hidden">
               <div className="space-y-4 w-full">
                 <div className="h-4 bg-white rounded-full w-3/4 animate-pulse"></div>
                 <div className="h-4 bg-white rounded-full w-full animate-pulse"></div>
                 <div className="h-4 bg-white rounded-full w-1/2 animate-pulse"></div>
                 <div className="h-20 bg-brand/10 rounded-xl border border-brand/20 flex items-center justify-center text-brand font-mono text-xs">AI PROCESSING...</div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
