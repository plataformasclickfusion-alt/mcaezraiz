
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Col 1: Logo & Tagline */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="size-6 text-primary">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold dark:text-white">MCA EZ</h2>
            </div>
            <p className="text-lg font-medium text-slate-700 dark:text-slate-300">Funding Your Future, Fast.</p>
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Contact Us</h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                <span>8735 Dunwoody Place, Suite 6, Atlanta, GA 30350</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-lg">call</span>
                <span>+1 (678) 716-1778</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-lg">mail</span>
                <span>info@mcaez.com</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Legal & Support</h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="border-t border-gray-100 dark:border-gray-800 pt-8 text-center space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-500 max-w-2xl mx-auto leading-relaxed italic">
            "MCA EZ is a strategic marketing and referral partner. Loans are processed and approved by National Business Capital. We do not make credit decisions directly."
          </p>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} MCA EZ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
