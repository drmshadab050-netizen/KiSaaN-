import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Calendar, 
  Droplets, 
  Leaf, 
  Wheat, 
  Sprout, 
  ChevronRight,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Activity } from '../../types';

export default function ActivityHistory({ onNavigate }: { onNavigate: (s: any) => void }) {
  const [filter, setFilter] = useState('all');

  const history: Partial<Activity>[] = [
    { id: '1', type: 'irrigation', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'verified', carbonCreditsEarned: 0.12 },
    { id: '2', type: 'sowing', timestamp: new Date(Date.now() - 86400000).toISOString(), status: 'verified', carbonCreditsEarned: 0.15 },
    { id: '3', type: 'ploughing', timestamp: new Date(Date.now() - 172800000).toISOString(), status: 'verified', carbonCreditsEarned: 0.10 },
    { id: '4', type: 'fertilizer', timestamp: new Date(Date.now() - 259200000).toISOString(), status: 'pending', carbonCreditsEarned: 0.08 },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      <header className="px-6 pt-12 pb-6 border-b border-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button onClick={() => onNavigate('dashboard')} className="p-1 -ml-1 text-slate-400">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-slate-900">Activity History</h2>
        </div>
        <button className="p-2 bg-slate-50 rounded-xl text-slate-400 border border-slate-100">
          <Search size={20} />
        </button>
      </header>

      <div className="px-6 py-4 flex space-x-2 overflow-x-auto no-scrollbar">
        {['All', 'Irrigation', 'Sowing', 'Fertilizer'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f.toLowerCase())}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
              filter === f.toLowerCase() 
                ? "bg-primary border-primary text-white shadow-md shadow-primary/20" 
                : "bg-white border-slate-200 text-slate-500"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-8">
        {/* Day Group */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Calendar size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Today</span>
          </div>
          <div className="space-y-3">
            {history.slice(0, 1).map((act) => (
              <HistoryCard key={act.id} activity={act} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Calendar size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Yesterday</span>
          </div>
          <div className="space-y-3">
            {history.slice(1, 2).map((act) => (
              <HistoryCard key={act.id} activity={act} />
            ))}
          </div>
        </div>

        <div>
           <div className="flex items-center space-x-2 mb-4">
            <Calendar size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Older</span>
          </div>
          <div className="space-y-3">
            {history.slice(2).map((act) => (
              <HistoryCard key={act.id} activity={act} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryCard({ activity }: { activity: Partial<Activity>, key?: string }) {
  const icons: any = {
    irrigation: Droplets,
    sowing: Leaf,
    ploughing: Wheat,
    fertilizer: Sprout,
    harvesting: Wheat
  };
  const Icon = icons[activity.type as string] || Sprout;

  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group"
    >
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-primary border border-slate-100 group-hover:bg-primary/5 transition-colors">
          <Icon size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800 capitalize leading-tight mb-1">{activity.type}</h4>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold border border-emerald-100 uppercase tracking-tighter shadow-sm flex items-center space-x-1">
              <CheckCircle2 size={10} />
              <span>{activity.status}</span>
            </span>
            <span className="text-slate-400 text-[10px] font-medium">{activity.carbonCreditsEarned} tCO2 Credits</span>
          </div>
        </div>
      </div>
      <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-primary transition-colors">
        <Eye size={20} />
      </button>
    </motion.div>
  );
}
