import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Map as MapIcon, Compass, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function OnboardingScreen({ onComplete }: { onComplete: (data: any) => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    village: '',
    farmingExperience: '0-2 yrs',
    area: '1.2'
  });

  const handleNext = () => {
    if (step === 1) setStep(2);
    else onComplete(formData);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Step Header */}
      <div className="px-6 pt-8 pb-4 border-b border-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {step > 1 && (
            <button onClick={() => setStep(1)} className="p-2 -ml-2 text-slate-400 hover:text-slate-600 transition-colors">
              <ArrowLeft size={20} />
            </button>
          )}
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Village Onboarding</h3>
            <p className="text-xl font-bold text-slate-900">
              {step === 1 ? "Farmer Information" : "Map Your Farm"}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {[1, 2].map((s) => (
            <div 
              key={s} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                step >= s ? "w-6 bg-primary" : "w-1.5 bg-slate-200"
              )} 
            />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text"
                    placeholder="Enter full name"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">Village</label>
                <div className="relative">
                  <MapIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text"
                    placeholder="Type village name"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider text-[10px]">Farming Experience (Years)</label>
                <div className="grid grid-cols-2 gap-3">
                  {['0-2', '2-5', '5-10', '10+'].map((exp) => (
                    <button
                      key={exp}
                      onClick={() => setFormData({ ...formData, farmingExperience: exp + ' yrs' })}
                      className={cn(
                        "py-4 px-4 rounded-2xl border transition-all text-sm font-bold",
                        formData.farmingExperience.startsWith(exp) 
                          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {exp} Years
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="relative aspect-square bg-slate-100 rounded-[40px] overflow-hidden border-2 border-slate-200 shadow-inner group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white space-y-2 px-8 text-center bg-black/20 backdrop-blur-[1px]">
                  <Compass size={48} className="animate-pulse shadow-glow" />
                  <p className="font-black text-sm uppercase tracking-widest">GPS LOCKED</p>
                  <p className="text-xs font-medium opacity-80">Walk boundary or draw to calculate acreage</p>
                </div>
                
                {/* Floating GPS Toggle */}
                <button className="absolute bottom-6 right-6 bg-primary text-white p-4 rounded-[24px] shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-white">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}>
                    <Compass size={24} />
                  </motion.div>
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-5 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary text-white p-3 rounded-2xl shadow-lg shadow-primary/20">
                      <MapIcon size={24} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Calculated Area</h4>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl font-black text-emerald-900">{formData.area}</span>
                        <span className="text-xs font-bold text-emerald-700">Acres</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="bg-slate-900 text-white py-5 rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-all">
                    <span>1. Walk</span>
                    <Compass size={16} />
                  </button>
                  <button className="bg-white border-2 border-slate-900 text-slate-900 py-5 rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 active:scale-95 transition-all">
                    <span>2. Draw</span>
                    <MapIcon size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Status</p>
                  <p className="text-sm font-bold text-slate-700 flex items-center justify-center space-x-1">
                    <CheckCircle2 size={14} className="text-primary" />
                    <span>GPS Active</span>
                  </p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Accuracy</p>
                  <p className="text-sm font-bold text-slate-700">± 2.4 m</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 border-t border-slate-50">
        <button
          onClick={handleNext}
          disabled={step === 1 && !formData.fullName}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center space-x-2"
        >
          <span>{step === 1 ? "Next Step" : "Save My Farm"}</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
