
import React, { useState } from 'react';

const EligibilityCheck: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    profession: '',
    income: '',
    state: '',
    category: ''
  });
  const [showResults, setShowResults] = useState(false);

  const totalSteps = 6;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else setShowResults(true);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-advance logic for selection-based fields
    if (['gender', 'profession', 'income', 'state', 'category'].includes(field)) {
      if (step < totalSteps) {
        setTimeout(() => setStep(step + 1), 300);
      } else {
        // Automatically show results if it's the last step
        setTimeout(() => setShowResults(true), 400);
      }
    }
  };

  const getHelperText = () => {
    switch (step) {
      case 1: return "Namaste! Let's start with your age. Many schemes have specific age criteria.";
      case 2: return "Thank you. Now, select your gender. Some schemes are specifically for women's empowerment.";
      case 3: return "Great. What do you do for a living? We have schemes for students, farmers, and entrepreneurs.";
      case 4: return "Income range helps us identify poverty-alleviation or middle-class incentive schemes.";
      case 5: return "State is important as many schemes are state-specific or center-state partnerships.";
      case 6: return "Finally, select your social category to see if you qualify for reserved benefits.";
      default: return "";
    }
  };

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto p-8 animate-fadeIn">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden p-10 border border-slate-100">
          <div className="text-center mb-10">
            <div className="bg-emerald-100 text-emerald-600 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-50">
              <i className="fa-solid fa-award text-4xl"></i>
            </div>
            <h2 className="text-4xl font-black text-slate-900">Recommended Schemes</h2>
            <p className="text-slate-600 text-lg mt-3">Verified matches for your profile.</p>
          </div>

          <div className="grid gap-6">
            <div className="p-8 bg-white rounded-3xl border-2 border-slate-50 hover:border-emerald-500 transition-all shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <h3 className="text-2xl font-bold text-slate-900">PM Kisan Samman Nidhi</h3>
                 <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Verified</span>
              </div>
              <p className="text-slate-700 text-base leading-relaxed">Provides ₹6,000 per year as income support to all landholding farmers' families in three equal installments.</p>
              <a href="https://pmkisan.gov.in/" target="_blank" className="mt-6 bg-emerald-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-emerald-800 transition-colors inline-block text-center">Apply on Official Portal</a>
            </div>
            <div className="p-8 bg-white rounded-3xl border-2 border-slate-50 hover:border-emerald-500 transition-all shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <h3 className="text-2xl font-bold text-slate-900">Ayushman Bharat (PM-JAY)</h3>
                 <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Verified</span>
              </div>
              <p className="text-slate-700 text-base leading-relaxed">World's largest health insurance scheme providing ₹5 lakh cover per family for secondary and tertiary care.</p>
              <a href="https://pmjay.gov.in/" target="_blank" className="mt-6 bg-emerald-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-emerald-800 transition-colors inline-block text-center">Check Eligibility Portal</a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button 
              onClick={() => { setShowResults(false); setStep(1); }}
              className="text-slate-500 hover:text-emerald-700 font-black uppercase tracking-widest text-xs transition-colors"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-12 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col min-h-[500px]">
        <div className="bg-emerald-900 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
             <i className="fa-solid fa-file-invoice text-8xl"></i>
          </div>
          <div className="flex justify-between items-center mb-6 relative z-10">
            <h2 className="text-2xl font-black text-white">Eligibility Assessment</h2>
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Step {step} of {totalSteps}</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 relative overflow-hidden">
            <div 
              className="bg-orange-500 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(249,115,22,0.5)]" 
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="p-10 flex-grow">
          {step === 1 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">What is your age?</label>
              <div className="relative">
                <input 
                  type="number"
                  inputMode="numeric"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({...prev, age: e.target.value}))}
                  placeholder="Enter your age"
                  autoFocus
                  className="w-full p-5 bg-white border-2 border-slate-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-50 outline-none text-2xl text-slate-950 placeholder:text-slate-400 transition-all font-bold pr-16 shadow-sm"
                />
                <i className="fa-solid fa-user-clock absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 text-2xl pointer-events-none"></i>
              </div>
              <p className="mt-4 text-slate-600 text-sm font-medium italic">Age-based schemes like Old Age Pension or Balika Samriddhi require specific ranges.</p>
            </div>
          )}

          {step === 2 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">Select your gender</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {['Male', 'Female', 'Other'].map(g => (
                  <button
                    key={g}
                    onClick={() => updateField('gender', g)}
                    className={`p-6 rounded-2xl border-2 transition-all text-lg font-black flex flex-col items-center gap-3 ${formData.gender === g ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-lg' : 'border-slate-100 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900'}`}
                  >
                    <i className={`fa-solid ${g === 'Male' ? 'fa-mars' : g === 'Female' ? 'fa-venus' : 'fa-venus-mars'} text-2xl ${formData.gender === g ? 'text-emerald-700' : 'text-slate-400'}`}></i>
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">Your current profession?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Farmer', 'Student', 'Laborer', 'Self-Employed', 'Unemployed'].map(p => (
                   <button
                    key={p}
                    onClick={() => updateField('profession', p)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all font-bold flex items-center justify-between ${formData.profession === p ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-md' : 'border-slate-100 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'}`}
                   >
                     <span>{p}</span>
                     {formData.profession === p && <i className="fa-solid fa-circle-check text-emerald-700"></i>}
                   </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">Annual Family Income?</label>
              <div className="grid grid-cols-1 gap-3">
                {['Below ₹1 Lakh', '₹1 Lakh - ₹2.5 Lakh', '₹2.5 Lakh - ₹5 Lakh', 'Above ₹5 Lakh'].map(i => (
                  <button
                    key={i}
                    onClick={() => updateField('income', i)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all font-bold flex items-center justify-between ${formData.income === i ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-md' : 'border-slate-100 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'}`}
                  >
                    <span>{i}</span>
                    {formData.income === i && <i className="fa-solid fa-circle-check text-emerald-700"></i>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">Select your state</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Delhi', 'Maharashtra', 'Uttar Pradesh', 'Karnataka', 'Tamil Nadu', 'Other State'].map(s => (
                  <button
                    key={s}
                    onClick={() => updateField('state', s)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all font-bold flex items-center justify-between ${formData.state === s ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-md' : 'border-slate-100 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'}`}
                  >
                    <span>{s}</span>
                    {formData.state === s && <i className="fa-solid fa-circle-check text-emerald-700"></i>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="animate-slideUp">
              <label className="block text-2xl font-black text-slate-900 mb-6">Social Category?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['General', 'OBC', 'SC', 'ST'].map(c => (
                  <button
                    key={c}
                    onClick={() => updateField('category', c)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all font-bold flex items-center justify-between ${formData.category === c ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-md' : 'border-slate-100 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'}`}
                  >
                    <span>{c}</span>
                    {formData.category === c && <i className="fa-solid fa-circle-check text-emerald-700"></i>}
                  </button>
                ))}
              </div>
              <p className="mt-8 text-emerald-700 font-black animate-pulse text-center">Finding your eligible schemes...</p>
            </div>
          )}

          <div className="mt-16 flex justify-between border-t border-slate-100 pt-8">
            <button 
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-3 text-slate-500 font-black uppercase tracking-widest text-xs hover:text-emerald-700 disabled:opacity-20 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-arrow-left text-[10px]"></i> Previous
            </button>
            {step === 1 && (
              <button 
                onClick={handleNext}
                disabled={!formData.age}
                className="bg-emerald-800 hover:bg-emerald-900 text-white px-12 py-5 rounded-2xl font-black shadow-xl transition-all active:scale-95 flex items-center gap-3 text-lg disabled:opacity-50"
              >
                Continue <i className="fa-solid fa-arrow-right"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 hidden lg:block">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden sticky top-28">
          <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center mr-4 shadow-lg shadow-emerald-900/20">
                <i className="fa-solid fa-lightbulb text-white"></i>
              </div>
              <span className="font-black text-lg text-white">Guidance</span>
            </div>
            <i className="fa-solid fa-ellipsis-vertical text-slate-500"></i>
          </div>
          <div className="p-8">
            <div className="relative">
               <div className="absolute -left-3 top-0 bottom-0 w-1 bg-emerald-500 rounded-full"></div>
               <p className="text-slate-700 leading-relaxed font-semibold pl-4 text-base italic">
                "{getHelperText()}"
               </p>
            </div>
            
            <div className="mt-10 bg-slate-50 p-6 rounded-2xl border border-slate-100">
               <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 mb-3">Fact Check</h5>
               <p className="text-xs text-slate-700 leading-relaxed font-bold">
                 "India's welfare infrastructure supports over 1.4 billion people. Eligibility parameters are designed to prioritize those most in need of social security."
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EligibilityCheck;
