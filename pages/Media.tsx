
import React from 'react';

const Media: React.FC = () => {
  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="bg-sky-50 py-16 px-4 mb-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-serif font-bold text-sky-900 mb-4">Media Gallery</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Capturing moments of worship, fellowship, and divine encounter in Ukunda.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
            <img 
              src={`https://picsum.photos/id/${100 + i}/1200/1200`} 
              alt="Gallery" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Media;
