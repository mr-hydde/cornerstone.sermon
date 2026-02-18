
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6 font-serif">Cornerstone Restoration</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Restoring souls, rebuilding lives, and revealing Christ's glory to the nations from Ukunda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-brand transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-brand transition-colors">
                <span className="sr-only">YouTube</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-brand transition-colors">Home</Link></li>
              <li><Link to="/sermons" className="text-slate-400 hover:text-brand transition-colors">Sermons Library</Link></li>
              <li><Link to="/media" className="text-slate-400 hover:text-brand transition-colors">Media Gallery</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-brand transition-colors">Get in Touch</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Our Location</h4>
            <p className="text-slate-400 mb-2">Ukunda, Kwale County</p>
            <p className="text-slate-400 mb-6">Kenya</p>
            <p className="text-brand font-medium">Sunday Service: 9:00 AM</p>
            <p className="text-brand font-medium">Midweek Service: Wed 5:30 PM</p>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Cornerstone Restoration Gospel Ministry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
