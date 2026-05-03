import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  TrendingUp, 
  Coins, 
  Leaf, 
  ChevronRight, 
  Info,
  CircleDollarSign,
  ArrowUpRight
} from 'lucide-react';
import { User } from '../../types';
import { cn } from '../../lib/utils';

export default function EarningsScreen({ user, onNavigate }: { user: User | null, onNavigate: (s: any) => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      <header className="px-6 pt-12 pb-8 bg-gradient-to-b from-primary/10 to-white">
        <div className="flex items-center space-x-3 mb-8">
          <button onClick={() => onNavigate('dashboard')} className="p-1 -ml-1 text-slate-400">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-slate-900">Your Earnings</h2>
        </div>

        <div className="bg-primary rounded-[40px] p-8 text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-white/70 text-xs font-bold uppercase tracking-[0.2em] mb-3">Estimated Value</p>
            <div className="flex items-baseline space-x-2 mb-6">
              <span className="text-sm font-bold text-white/80">₹</span>
              <h3 className="text-5xl font-black tracking-tight">1,200</h3>
            </div>
            
            <div className="w-full h-[1px] bg-white/20 mb-6" />

            <div className="flex w-full justify-between items-center px-4">
              <div className="text-center">
                <p className="text-[10px] font-bold text-white/60 mb-1 uppercase tracking-widest leading-none">Carbon Credits</p>
                <p className="text-lg font-black leading-none">0.45 <span className="text-xs font-medium text-white/60 uppercase">tCO2</span></p>
              </div>
              <div className="w-[1px] h-8 bg-white/20" />
              <div className="text-center">
                <p className="text-[10px] font-bold text-white/60 mb-1 uppercase tracking-widest leading-none">Market Rate</p>
                <p className="text-lg font-black leading-none">₹2,800 <span className="text-xs font-medium text-white/60 uppercase">/t</span></p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        <section>
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Activities Impact</h3>
          <div className="space-y-4">
            <ImpactItem 
              icon={<TrendingUp size={18} className="text-emerald-500" />} 
              label="Irrigation Efficiency" 
              sub="Reduced water waste by 30%" 
              reward="+₹450" 
            />
            <ImpactItem 
              icon={<Leaf size={18} className="text-primary" />} 
              label="Organic Fertilizer" 
              sub="Zero chemical runoff detected" 
              reward="+₹750" 
            />
          </div>
        </section>

        <section className="bg-amber-50 rounded-[32px] p-6 border border-amber-100 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary shadow-sm mb-4 border border-amber-100">
            <ArrowUpRight size={28} strokeWidth={3} />
          </div>
          <h4 className="text-lg font-bold text-amber-900 mb-2">Want to Earn More?</h4>
          <p className="text-amber-800/70 text-sm mb-6 leading-relaxed">Complete daily challenges and watch training videos to boost your rewards.</p>
          <button 
            onClick={() => onNavigate('learning')}
            className="w-full bg-secondary hover:bg-orange-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-secondary/30 transition-all flex items-center justify-center space-x-2"
          >
            <span>Learn & Earn More</span>
            <ChevronRight size={18} />
          </button>
        </section>

        <footer className="py-4 text-center">
          <div className="inline-flex items-center space-x-2 text-slate-400 hover:text-primary transition-colors cursor-pointer group">
            <Info size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest border-b border-transparent group-hover:border-primary">How are earnings calculated?</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ImpactItem({ icon, label, sub, reward }: any) {
  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
          {icon}
        </div>
        <div>
          <h4 className="font-bold text-slate-800 leading-tight">{label}</h4>
          <p className="text-xs text-slate-400 font-medium">{sub}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-emerald-600 font-black text-sm tracking-tight">{reward}</p>
      </div>
    </div>
  );
}
