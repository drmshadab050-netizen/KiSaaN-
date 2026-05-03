import { motion } from 'motion/react';
import { Camera, X, MapPin, Clock, ShieldCheck, Zap } from 'lucide-react';

export default function CameraScreen({ onCapture, onBack }: { onCapture: (data?: string) => void, onBack: () => void }) {
  const handleCapture = () => {
    // In a real app, this would get actual image data.
    // For this prototype, we'll use a placeholder.
    onCapture('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');
  };

  return (
    <div className="h-full bg-black relative flex flex-col">
      {/* Viewfinder area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        {/* Mock Viewfinder background (simulating image) */}
        <div className="absolute inset-0 bg-slate-900 border-x-4 border-slate-800" />
        
        {/* Perspective overlay */}
        <div className="absolute inset-4 border border-white/20 rounded-2xl pointer-events-none">
          <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-white/10" />
          <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-white/10" />
        </div>

        {/* GPS Indicator Overlay */}
        <div className="absolute top-8 left-8 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <MapPin size={14} className="text-white" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">GPS Locked: 77.21, 28.66</span>
        </div>

        {/* Time Overlay */}
        <div className="absolute top-8 right-8 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
          <Clock size={14} className="text-white" />
          <span className="text-[10px] font-bold text-white tracking-widest">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        {/* Trust Indicator */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-primary/30">
          <ShieldCheck size={18} className="text-primary fill-primary/20" />
          <span className="text-xs font-black text-primary uppercase tracking-widest">Verification Active</span>
        </div>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-16 h-16 border-2 border-white/30 rounded-full flex items-center justify-center"
        >
          <div className="w-2 h-2 bg-white/30 rounded-full" />
        </motion.div>
      </div>

      {/* Controls */}
      <div className="bg-black/90 backdrop-blur-xl pt-4 pb-12 px-8">
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X size={24} />
          </button>

          <button 
            onClick={handleCapture}
            className="w-20 h-20 bg-white rounded-full p-2 active:scale-95 transition-transform"
          >
            <div className="w-full h-full border-4 border-black/10 rounded-full bg-slate-50 flex items-center justify-center">
               <Camera size={32} className="text-slate-900" />
            </div>
          </button>

          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-primary">
            <Zap size={20} fill="currentColor" />
          </div>
        </div>
        
        <div className="mt-8 flex justify-center space-x-6">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] border-b-2 border-primary pb-1 text-primary">Photo</span>
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] pb-1">Video</span>
        </div>
      </div>
    </div>
  );
}
