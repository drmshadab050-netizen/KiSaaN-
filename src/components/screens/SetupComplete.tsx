import { motion } from 'motion/react';
import { CheckCircle2, Map, User, ArrowRight } from 'lucide-react';

export default function SetupComplete({ user, onNavigate }: { user: any, onNavigate: (s: any) => void }) {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-8 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-primary/40"
      >
        <CheckCircle2 size={48} strokeWidth={3} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Welcome, {user?.name}!
        </h2>
        <p className="text-slate-500 font-medium max-w-[280px] mx-auto leading-relaxed">
          Your farm setup is complete. You are now ready to track activities and earn carbon credits.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full grid grid-cols-2 gap-4 mt-12"
      >
        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col items-center">
          <Map className="text-primary mb-2" size={24} />
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Farm Mapped</span>
          <span className="text-sm font-bold text-slate-700">1.2 Acres</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col items-center">
          <User className="text-primary mb-2" size={24} />
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Trust Score</span>
          <span className="text-sm font-bold text-slate-700">85 (Initial)</span>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={() => onNavigate('dashboard')}
        className="w-full mt-12 bg-primary text-white font-black py-5 rounded-3xl shadow-xl shadow-primary/30 flex items-center justify-center space-x-3 active:scale-95 transition-all"
      >
        <span>Go to Dashboard</span>
        <ArrowRight size={20} strokeWidth={3} />
      </motion.button>
    </div>
  );
}
