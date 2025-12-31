
import React, { useState } from 'react';
import { Scheme } from '../types';

const Schemes: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const schemes: Scheme[] = [
    { 
      id: '1', 
      name: 'PM Kisan Samman Nidhi', 
      category: 'Agriculture', 
      beneficiary: 'Farmers', 
      summary: 'Financial assistance of ₹6,000 per year to landholding farmer families.', 
      highlights: ['₹6000 Yearly', 'Direct Bank Transfer'],
      url: 'https://pmkisan.gov.in/'
    },
    { 
      id: '2', 
      name: 'Ayushman Bharat (PM-JAY)', 
      category: 'Healthcare', 
      beneficiary: 'Lower Income', 
      summary: 'Health insurance cover of up to ₹5 lakh per family per year.', 
      highlights: ['₹5 Lakh Cover', 'Cashless Hospitalization'],
      url: 'https://pmjay.gov.in/'
    },
    { 
      id: '3', 
      name: 'Pradhan Mantri Awas Yojana', 
      category: 'Housing', 
      beneficiary: 'All', 
      summary: 'Housing for all by providing interest subsidies on housing loans.', 
      highlights: ['Interest Subsidy', 'Pucca House'],
      url: 'https://pmaymis.gov.in/'
    },
    { 
      id: '4', 
      name: 'Sukanya Samriddhi Yojana', 
      category: 'Financial', 
      beneficiary: 'Girls', 
      summary: 'Government-backed savings scheme for the girl child under 10.', 
      highlights: ['Highest Interest', 'Tax Saving 80C'],
      url: 'https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89'
    },
    { 
      id: '5', 
      name: 'PM Kaushal Vikas Yojana', 
      category: 'Employment', 
      beneficiary: 'Youth', 
      summary: 'Outcome-based skill training to make youth employable.', 
      highlights: ['Skill Certification', 'Job Placement Support'],
      url: 'https://www.pmkvyofficial.org/'
    },
    { 
      id: '6', 
      name: 'Atal Pension Yojana', 
      category: 'Financial', 
      beneficiary: 'Unorganized Sector', 
      summary: 'Pension scheme for citizens in the unorganized sector.', 
      highlights: ['Guaranteed Pension', 'Death Benefits'],
      url: 'https://npscra.nsdl.co.in/scheme-details.php'
    },
  ];

  const categories = ['All', 'Agriculture', 'Healthcare', 'Housing', 'Financial', 'Employment'];

  const filteredSchemes = filter === 'All' 
    ? schemes 
    : schemes.filter(s => s.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight leading-none">Scheme Directory.</h1>
          <p className="text-slate-500 text-lg font-medium">Verified central and state-level welfare initiatives updated for {new Date().getFullYear()}.</p>
        </div>
        <div className="flex-shrink-0">
          <div className="bg-emerald-100 text-emerald-800 px-6 py-4 rounded-2xl flex items-center gap-4 border border-emerald-200">
             <i className="fa-solid fa-circle-info text-2xl"></i>
             <div>
               <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Total Schemes</p>
               <p className="text-xl font-black leading-none">{schemes.length} Featured</p>
             </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-3 rounded-2xl text-sm font-black transition-all tracking-wide border-2 ${filter === cat ? 'bg-emerald-900 border-emerald-900 text-white shadow-xl shadow-emerald-200' : 'bg-white border-slate-100 text-slate-500 hover:border-emerald-300 hover:text-emerald-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredSchemes.map(scheme => (
          <a 
            key={scheme.id} 
            href={scheme.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border-2 border-transparent hover:border-orange-400 hover:shadow-2xl transition-all p-8 flex flex-col group transform hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-6">
              <span className="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{scheme.category}</span>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter"><i className="fa-solid fa-id-card-clip mr-2 text-emerald-500"></i> {scheme.beneficiary}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight group-hover:text-emerald-900 transition-colors">{scheme.name}</h3>
            <p className="text-sm text-slate-500 mb-8 flex-grow leading-relaxed font-medium">{scheme.summary}</p>
            <div className="space-y-3 mb-6 bg-slate-50 p-5 rounded-2xl">
              {scheme.highlights.map((h, i) => (
                <div key={i} className="flex items-center text-xs text-slate-700 font-black tracking-tight">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3 shrink-0"></div> {h}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center text-emerald-900 font-black uppercase tracking-widest text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              Visit Official Website <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-[8px]"></i>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Schemes;
