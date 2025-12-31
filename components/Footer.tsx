
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-100/60 py-16 border-t-4 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          {/* Branding & Tagline */}
          <div className="flex flex-col">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-lg bg-white mr-4 flex flex-col overflow-hidden shadow-lg">
                <div className="h-1/3 bg-orange-500"></div>
                <div className="h-1/3 bg-white"></div>
                <div className="h-1/3 bg-emerald-600"></div>
              </div>
              <div>
                <h3 className="text-white font-black text-3xl tracking-tighter leading-none">SchemeSetu</h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-orange-400 font-bold">Government of India Insight</span>
              </div>
            </div>
            <p className="text-base leading-relaxed font-medium max-w-md">
              A private digital public good initiative dedicated to facilitating citizen awareness of Government of India welfare schemes. Bridging the gap between policy and the people.
            </p>
          </div>

          {/* Development Team */}
          <div className="flex flex-col md:items-end md:text-right">
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-6">Developed By</h4>
            <div className="mb-4">
               <span className="text-orange-400 font-black text-2xl block mb-2 tracking-tight italic">Eco Coders</span>
            </div>
            <ul className="text-sm space-y-2 font-bold text-emerald-50">
              <li>Rohith Y P</li>
              <li>Bhavana H R</li>
              <li>Nivedha S</li>
              <li>Adarsh R</li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="border-t border-emerald-900 pt-10 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-white">Legal Disclaimer</p>
            <p className="text-xs leading-relaxed opacity-70 font-medium italic">
              SchemeSetu is an independent platform and is NOT an official representative of the Government of India or any State Government. All data is sourced from public domain records. Verify all information on official portals before taking any action.
            </p>
          </div>
          <div className="mt-8 text-[11px] font-black uppercase tracking-widest text-emerald-100/40">
            &copy; {new Date().getFullYear()} SchemeSetu Initiative | Built by <span className="text-orange-400">Eco Coders</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
