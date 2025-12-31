
import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const categories = [
    { title: 'Students', icon: 'fa-user-graduate', color: 'bg-orange-50 text-orange-600 border-orange-100' },
    { title: 'Farmers', icon: 'fa-tractor', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { title: 'Women', icon: 'fa-person-dress', color: 'bg-blue-50 text-blue-600 border-blue-100' },
    { title: 'Seniors', icon: 'fa-person-cane', color: 'bg-slate-50 text-slate-600 border-slate-200' },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-emerald-900 text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <i className="fa-solid fa-landmark absolute -top-10 -left-10 text-[300px] rotate-12"></i>
           <i className="fa-solid fa-wheat-awn absolute -bottom-20 -right-20 text-[250px] -rotate-12"></i>
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-orange-500 text-white text-xs font-black uppercase tracking-[0.2em]">
            Bridging Nations, Building Lives
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight leading-tight">
            SchemeSetu – <span className="text-orange-400">Government</span> Benefits Simplified.
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100/80 mb-12 max-w-3xl mx-auto font-medium">
            Discover thousands of Indian government welfare schemes instantly. Empowering every citizen with the right information at the right time.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button 
              onClick={() => onNavigate(Page.ELIGIBILITY)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-xl font-black shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 text-lg"
            >
              Start Eligibility Check
            </button>
            <button 
              onClick={() => onNavigate(Page.SCHEMES)}
              className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 hover:bg-white/20 px-10 py-5 rounded-xl font-black transition-all text-lg"
            >
              Browse All Schemes
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black text-slate-900 leading-none mb-4">Welfare for All.</h2>
            <p className="text-slate-500 text-lg">We categorize benefits to help you find what matters most to your specific life stage and profession.</p>
          </div>
          <div className="hidden md:block h-1 w-32 bg-orange-400 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-lg shadow-slate-200/50 border-b-4 border-slate-100 hover:border-emerald-600 transition-all group">
              <div className={`${cat.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-8 border transition-all group-hover:scale-110`}>
                <i className={`fa-solid ${cat.icon} text-3xl`}></i>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">{cat.title}</h3>
              <p className="text-slate-500 text-sm">Targeted central and state-level schemes for {cat.title.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-24 px-4 border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text Replacement for Image */}
          <div className="relative group">
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-orange-100 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-60"></div>
            <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-[2.5rem] shadow-2xl relative z-10 border-8 border-white p-12 aspect-square flex flex-col justify-center overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                 <i className="fa-solid fa-quote-right text-9xl text-white"></i>
               </div>
               <h3 className="text-orange-400 font-black text-xs uppercase tracking-[0.4em] mb-4">Our Mission</h3>
               <p className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight mb-8">
                Empowering every citizen with <span className="underline decoration-orange-500 underline-offset-8">knowledge</span> and access.
               </p>
               <p className="text-emerald-100/70 text-lg font-medium leading-relaxed">
                SchemeSetu is built on the foundation of transparency and inclusivity. We believe that no citizen should be left behind due to a lack of awareness about their entitled benefits.
               </p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-8">Digital India in Action.</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-100 text-emerald-700 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-5 mt-1">
                   <i className="fa-solid fa-magnifying-glass text-lg"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Intelligent Discovery</h4>
                  <p className="text-slate-600">Our logic engine processes thousands of criteria to match you with valid schemes in seconds.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-orange-100 text-orange-700 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-5 mt-1">
                   <i className="fa-solid fa-shield-halved text-lg"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Zero Data Storage</h4>
                  <p className="text-slate-600">We respect your privacy. All eligibility checks happen locally on your device.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-5 mt-1">
                   <i className="fa-solid fa-link text-lg"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Official Gateways</h4>
                  <p className="text-slate-600">Directly connect to authentic government portals to begin your application process.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
