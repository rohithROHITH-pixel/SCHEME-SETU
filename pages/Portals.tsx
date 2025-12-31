
import React from 'react';

const Portals: React.FC = () => {
  const portals = [
    { id: '1', name: 'myGov India', description: 'World\'s largest citizen engagement platform for participative governance.', url: 'https://www.mygov.in', icon: 'fa-landmark' },
    { id: '2', name: 'Scholarship Portal', description: 'Single window solution for various scholarship schemes of Central and State governments.', url: 'https://scholarships.gov.in', icon: 'fa-graduation-cap' },
    { id: '3', name: 'PMJDY Portal', description: 'Gateway for Pradhan Mantri Jan-Dhan Yojana ensuring financial inclusion for all.', url: 'https://pmjdy.gov.in', icon: 'fa-building-columns' },
    { id: '4', name: 'UIDAI - Aadhaar', description: 'Unique Identification Authority of India providing digital identity for all residents.', url: 'https://uidai.gov.in', icon: 'fa-fingerprint' },
    { id: '5', name: 'Startup India', description: 'Flagship initiative intended to build a strong eco-system for nurturing innovation.', url: 'https://www.startupindia.gov.in', icon: 'fa-rocket' },
    { id: '6', name: 'Digital India', description: 'Campaign to ensure that Government services are made available to citizens electronically.', url: 'https://www.digitalindia.gov.in', icon: 'fa-microchip' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <div className="inline-block px-4 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-black uppercase tracking-widest mb-4">Authentic Resources</div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight">Official Portals Directory.</h1>
        <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg font-medium">Securely navigate to official Government of India websites. Avoid unofficial platforms for data safety.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {portals.map(portal => (
          <div key={portal.id} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col items-center text-center hover:shadow-2xl transition-all hover:-translate-y-2 group">
            <div className="bg-slate-50 text-slate-800 w-24 h-24 rounded-3xl flex items-center justify-center mb-8 shadow-inner group-hover:bg-orange-500 group-hover:text-white transition-all">
              <i className={`fa-solid ${portal.icon} text-3xl`}></i>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4">{portal.name}</h3>
            <p className="text-slate-500 text-sm mb-10 flex-grow leading-relaxed font-medium">{portal.description}</p>
            <a 
              href={portal.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white px-8 py-5 rounded-2xl font-black transition-all shadow-xl shadow-emerald-100 flex items-center justify-center uppercase tracking-widest text-xs"
            >
              Access Portal <i className="fa-solid fa-external-link ml-3 text-[10px]"></i>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portals;
