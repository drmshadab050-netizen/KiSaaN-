import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Droplets, 
  Leaf, 
  Sprout, 
  Wheat, 
  X, 
  Camera, 
  MapPin, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Info,
  AlertTriangle
} from 'lucide-react';
import { ActivityType } from '../../types';
import { cn } from '../../lib/utils';
import { verifyActivity, VerificationResult } from '../../services/aiService';

const ACTIVITY_TYPES: { type: ActivityType, label: string, icon: any, color: string }[] = [
  { type: 'ploughing', label: 'Ploughing', icon: Wheat, color: 'text-amber-600 bg-amber-50 border-amber-100' },
  { type: 'irrigation', label: 'Irrigation', icon: Droplets, color: 'text-blue-600 bg-blue-50 border-blue-100' },
  { type: 'fertilizer', label: 'Fertilizer', icon: Sprout, color: 'text-purple-600 bg-purple-50 border-purple-100' },
  { type: 'sowing', label: 'Sowing', icon: Leaf, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { type: 'harvesting', label: 'Harvesting', icon: Wheat, color: 'text-orange-600 bg-orange-50 border-orange-100' },
];

export default function ActivityLogging({ onNavigate, onCapture, photo }: { onNavigate: (s: any) => void, onCapture: () => void, photo: string | null }) {
  const [selectedType, setSelectedType] = useState<ActivityType | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [verification, setVerification] = useState<VerificationResult | null>(null);

  const handleSubmit = async () => {
    if (!photo || !selectedType) return;
    
    setIsSubmitting(true);
    
    const result = await verifyActivity(selectedType, photo, notes);
    setVerification(result);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => onNavigate('dashboard'), 4000);
    }, 1500);
  };

  if (isSuccess && verification) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white p-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center text-white mb-6 shadow-xl",
            verification.isVerified ? "bg-primary shadow-primary/30" : "bg-secondary shadow-secondary/30"
          )}
        >
          {verification.isVerified ? <CheckCircle2 size={48} /> : <AlertTriangle size={48} />}
        </motion.div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
          {verification.isVerified ? "Activity Verified!" : "Verification Pending"}
        </h2>
        
        <p className="text-slate-500 text-center mb-8 px-4">
          {verification.reason}
        </p>

        {verification.isVerified && (
          <div className="bg-emerald-50 px-6 py-4 rounded-3xl border border-emerald-100 flex flex-col items-center">
            <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-1">Carbon Credits Earned</span>
            <span className="text-3xl font-black text-emerald-900">+{verification.suggestedCredits}</span>
          </div>
        )}

        <div className="mt-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
          Returning to dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 border-b border-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button onClick={() => onNavigate('dashboard')} className="p-1 -ml-1 text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">New Entry</h3>
            <p className="text-xl font-bold text-slate-900 leading-none">
              {!selectedType ? "Select Activity" : `Activity: ${selectedType}`}
            </p>
          </div>
        </div>
        <div className="bg-amber-50 p-2 rounded-xl border border-amber-100">
          <Info size={16} className="text-amber-500" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-32">
        {!selectedType ? (
          <div className="grid grid-cols-2 gap-4">
            {ACTIVITY_TYPES.map((item) => (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type)}
                className={cn(
                  "flex flex-col items-center justify-center p-6 rounded-[32px] border transition-all active:scale-95 group",
                  item.color
                )}
              >
                <item.icon size={32} className="mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-sm uppercase tracking-tight">{item.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            {/* Photo Section */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Take Photo (Required)</h4>
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-500 font-bold uppercase tracking-tighter">Camera Only</span>
              </div>
              <button 
                onClick={onCapture}
                className={cn(
                  "w-full aspect-[4/3] rounded-[32px] border-2 border-dashed flex flex-col items-center justify-center space-y-3 transition-all overflow-hidden",
                  photo ? "border-primary bg-primary/5" : "border-slate-200 hover:border-primary/50 hover:bg-slate-50"
                )}
              >
                {photo ? (
                  <div className="w-full h-full relative group">
                    <img src={`data:image/png;base64,${photo}`} alt="Activity" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera size={40} className="text-white" />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 text-primary">
                      <Camera size={32} />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-slate-700">Open Camera</p>
                      <p className="text-xs text-slate-400">Capture your current work</p>
                    </div>
                  </>
                )}
              </button>
            </section>

            {/* Metadata Section */}
            <section className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-2 rounded-xl text-primary shadow-sm">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</p>
                  <p className="text-sm font-bold text-slate-700">77.21, 28.66 (Auto-detected)</p>
                </div>
                <CheckCircle2 size={20} className="text-emerald-500" />
              </div>

              <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-2 rounded-xl text-primary shadow-sm">
                  <Clock size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time</p>
                  <p className="text-sm font-bold text-slate-700">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (System Lock)</p>
                </div>
                <CheckCircle2 size={20} className="text-emerald-500" />
              </div>
            </section>

            {/* Notes Section */}
            <section className="space-y-2">
              <label className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">Notes (Optional)</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 min-h-[100px] outline-none focus:ring-2 focus:ring-primary transition-all text-slate-700"
                placeholder="Ex: Irrigated east field for 2 hours..."
              />
            </section>

            <button 
              onClick={handleSubmit}
              disabled={isSubmitting || !photo}
              className="w-full bg-primary hover:bg-primary-dark disabled:bg-slate-200 disabled:shadow-none text-white font-black py-5 rounded-3xl shadow-xl shadow-primary/30 transition-all flex items-center justify-center space-x-3 active:scale-95"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Logging...</span>
                </div>
              ) : (
                <>
                  <span>Submit Activity</span>
                  <ArrowRight size={22} />
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {!selectedType && (
        <div className="p-6 bg-slate-50 rounded-t-[40px] border-t border-slate-100">
          <p className="text-slate-400 text-xs font-medium text-center uppercase tracking-widest">
            Choose the type of farming work you did
          </p>
        </div>
      )}
    </div>
  );
}
