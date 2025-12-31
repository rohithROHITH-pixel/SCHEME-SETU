
import React, { useState } from 'react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', page: Page.HOME },
    { label: 'Assistance', page: Page.CHAT },
    { label: 'Eligibility', page: Page.ELIGIBILITY },
    { label: 'Schemes', page: Page.SCHEMES },
    { label: 'Portals', page: Page.PORTALS },
  ];

  return (
    <header className="bg-emerald-900 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate(Page.HOME)}>
            {/* Professional Blue & White Logo */}
            <div className="relative w-11 h-11 flex items-center justify-center mr-3 bg-white rounded-xl shadow-lg border-2 border-blue-50 group-hover:border-blue-400 transition-colors overflow-hidden">
              <div className="flex items-center justify-center">
                 <i className="fa-solid fa-dharmachakra text-blue-700 text-2xl"></i>
              </div>
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white block leading-none group-hover:text-blue-200 transition-colors">SchemeSetu</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={`text-[11px] font-black transition-all uppercase tracking-widest py-2 px-3 rounded-lg hover:bg-white/10 ${
                  currentPage === link.page ? 'text-blue-300 bg-white/5 shadow-inner' : 'text-emerald-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-blue-300 focus:outline-none transition-colors"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-emerald-950 border-t border-emerald-800 animate-fadeIn">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => {
                  onNavigate(link.page);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-bold uppercase tracking-wide ${
                  currentPage === link.page ? 'bg-blue-600 text-white' : 'text-emerald-100 hover:bg-emerald-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
