
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 h-20 flex items-center shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="size-8 text-primary">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
            </svg>
          </div>
          <h1 className="text-xl font-black leading-tight tracking-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">MCA EZ</h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-200">Home</Link>
          
          {/* Dropdown Industries */}
          <div className="relative group dropdown py-4">
            <button className="flex items-center gap-1 text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-200">
              Industries
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl p-2 w-56 animate-in fade-in slide-in-from-top-2 duration-200">
              <Link to="/construction" className="block px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all">Construction</Link>
              <Link to="/transportation" className="block px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all">Transportation</Link>
              <Link to="/healthcare" className="block px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all">Healthcare</Link>
              <Link to="/restaurants" className="block px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all">Restaurants</Link>
            </div>
          </div>

          <Link to="/how-it-works" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-200">How it Works</Link>
          <Link to="/about" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-200">About Us</Link>
          <Link to="/contact" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-200">Contact</Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a 
            href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#8CC63F] hover:bg-[#7ab332] text-slate-900 px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-0.5 text-sm"
          >
            Check Eligibility
          </a>
          <button className="md:hidden p-2 text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
