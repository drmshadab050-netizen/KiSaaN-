import { motion } from 'motion/react';
import { 
  Bell, 
  Leaf, 
  Droplets, 
  ShieldCheck, 
  Zap, 
  History, 
  ChevronRight,
  TrendingUp,
  Map as MapIcon,
  Plus
} from 'lucide-react';
import { User, Activity } from '../../types';
import { cn } from '../../lib/utils';

export default function Dashboard({ user, onNavigate }: { user: User | null, onNavigate: (s: any) => void }) {
  const activities: Partial<Activity>[] = [
    { type: 'irrigation', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'verified' },
    { type: 'sowing', timestamp: new Date(Date.now() - 86400000).toISOString(), status: 'verified' },
  ];

  return (
    <div className="min-h-full bg-slate-50">
      {/* Header */}
      <header className="bg-white px-6 pt-12 pb-6 rounded-b-[40px] shadow-sm border-b border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">
              {user?.fullName[0] || 'F'}
            </div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center">
                <span>Namaste</span>
                <span className="ml-1 text-base">🙏</span>
              </p>
              <h2 className="text-xl font-bold text-slate-900">{user?.fullName || 'Farmer'}</h2>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('notifications')}
            className="relative p-2 text-slate-400 hover:text-primary transition-colors border border-slate-100 rounded-xl"
          >
            <Bell size={24} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-emerald-50 p-4 rounded-3xl border border-emerald-100">
            <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-1">Land Size</p>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black text-emerald-900">1.2</span>
              <span className="text-xs font-bold text-emerald-700">Acres</span>
            </div>
            <p className="text-emerald-600 text-[10px] mt-1 font-medium">{user?.village || 'Kharar'}</p>
          </div>
          <div className="bg-amber-50 p-4 rounded-3xl border border-amber-100 flex flex-col justify-between">
            <div>
              <p className="text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-1">Earnings</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-black text-amber-900">₹{user?.totalEarnings || '1250'}</span>
              </div>
            </div>
            <div className="w-full bg-amber-200 h-1 rounded-full mt-2">
              <div className="w-10/12 bg-amber-500 h-full rounded-full" />
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-8 space-y-8">
        {/* Daily Reminder */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-primary to-primary-dark p-6 rounded-[32px] text-white shadow-xl shadow-primary/30 relative overflow-hidden group"
        >
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2">
              <Zap size={18} className="text-secondary fill-secondary" />
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest">Today's Task</p>
            </div>
            <h3 className="text-xl font-bold mb-4">Did you irrigate the west field today?</h3>
            <button 
              onClick={() => onNavigate('logging')}
              className="bg-white text-primary px-6 py-2 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-all"
            >
              Log Activity
            </button>
          </div>
        </motion.div>

        {/* Progress Stats */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Your Progress</h3>
            <button onClick={() => onNavigate('earnings')} className="text-primary text-sm font-bold flex items-center space-x-1">
              <span>View Details</span>
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ProgressCard 
              icon={<History className="text-blue-500" />} 
              label="Activities" 
              value="12" 
              subValue="This month" 
              color="blue"
            />
            <ProgressCard 
              icon={<TrendingUp className="text-secondary" />} 
              label="Carbon Score" 
              value="+18" 
              subValue="Credits earned" 
              color="orange"
            />
          </div>
        </section>

        {/* Recent Activities */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Recent Logs</h3>
            <button onClick={() => onNavigate('history')} className="text-slate-400 text-sm font-bold">See All</button>
          </div>
          <div className="space-y-3">
            {activities.map((act, index) => (
              <div key={index} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
                <div className="flex items-center space-x-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    act.type === 'irrigation' ? "bg-blue-50 text-blue-500" : "bg-emerald-50 text-emerald-500"
                  )}>
                    {act.type === 'irrigation' ? <Droplets size={20} /> : <Leaf size={20} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 capitalize">{act.type}</h4>
                    <p className="text-slate-400 text-xs">{new Date(act.timestamp!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                  {act.status}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Action Hint */}
      <div className="fixed bottom-24 right-6 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white px-3 py-1 rounded-lg shadow-md border border-slate-100 mb-2"
        >
          <span className="text-[10px] font-bold text-primary uppercase">Add New log</span>
        </motion.div>
      </div>
    </div>
  );
}

function ProgressCard({ icon, label, value, subValue, color }: any) {
  const colorMap: any = {
    blue: "bg-blue-50 border-blue-100",
    orange: "bg-orange-50 border-orange-100",
    emerald: "bg-emerald-50 border-emerald-100"
  };

  return (
    <div className={cn("p-5 rounded-[32px] border", colorMap[color])}>
      <div className="mb-3">{icon}</div>
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
      <p className="text-[10px] font-medium text-slate-400">{subValue}</p>
    </div>
  );
}
