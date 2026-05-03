import { motion } from 'motion/react';
import { Bell, ArrowLeft, Clock, Info, CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const NOTIFICATIONS = [
  {
    id: 1,
    title: "Log today's activity",
    message: "Don't forget to track your daily farming actions to stay in the Carbon rewards program.",
    time: "2h ago",
    type: 'reminder',
    unread: true
  },
  {
    id: 2,
    title: "Watch & Earn",
    message: "New training video available: 'Water Saving Techniques'. Watch now to earn ₹50.",
    time: "5h ago",
    type: 'earning',
    unread: true
  },
  {
    id: 3,
    title: "Activity Verified",
    message: "Your 'Irrigation' activity from yesterday has been verified. +1.5 Carbon Credits added.",
    time: "1d ago",
    type: 'success',
    unread: false
  }
];

export default function Notifications({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full bg-white flex flex-col">
      <header className="p-6 pb-2 flex items-center justify-between bg-white sticky top-0 z-10 border-b border-slate-50">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 active:scale-90 transition-all border border-slate-100"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Notifications</h2>
        </div>
        <div className="relative">
          <Bell className="text-slate-300" size={24} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {NOTIFICATIONS.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "p-5 rounded-[32px] border transition-all active:scale-[0.98] flex space-x-4",
              notif.unread ? "bg-primary/[0.03] border-primary/10" : "bg-white border-slate-100"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
              notif.type === 'reminder' ? "bg-amber-100 text-amber-600" :
              notif.type === 'earning' ? "bg-emerald-100 text-emerald-600" :
              "bg-blue-100 text-blue-600"
            )}>
              {notif.type === 'reminder' ? <Clock size={20} /> :
               notif.type === 'earning' ? <CheckCircle2 size={20} /> :
               <Info size={20} />}
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className={cn("font-bold", notif.unread ? "text-slate-900" : "text-slate-600")}>
                  {notif.title}
                </h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{notif.time}</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {notif.message}
              </p>
              
              <button className="flex items-center space-x-1 text-xs font-black text-primary pt-2 uppercase tracking-widest">
                <span>View Details</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-6">
        <button className="w-full bg-slate-900 text-white font-black py-5 rounded-3xl shadow-xl shadow-slate-200 flex items-center justify-center space-x-3 active:scale-95 transition-all">
          Mark all as read
        </button>
      </div>
    </div>
  );
}
