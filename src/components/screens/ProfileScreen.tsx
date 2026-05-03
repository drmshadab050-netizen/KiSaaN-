import { motion } from 'motion/react';
import { 
  User as UserIcon, 
  MapPin, 
  Languages, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  ShieldCheck,
  Settings,
  Bell
} from 'lucide-react';
import { User } from '../../types';
import { cn } from '../../lib/utils';

export default function ProfileScreen({ user, onNavigate, onLogout }: { 
  user: User | null, 
  onNavigate: (s: any) => void,
  onLogout: () => void
}) {
  const menuItems = [
    { icon: MapPin, label: "My Land", sub: "1.2 Acre Map", color: "text-emerald-500 bg-emerald-50", action: () => onNavigate('onboarding') },
    { icon: Bell, label: "Notifications", sub: "On", color: "text-purple-500 bg-purple-50", action: () => onNavigate('notifications') },
    { icon: ShieldCheck, label: "Admin Console", sub: "Verify Activities", color: "text-slate-900 bg-slate-100", action: () => onNavigate('admin') },
    { icon: HelpCircle, label: "Help & Support", sub: "Contact Us", color: "text-amber-500 bg-amber-50", action: () => {} },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      <header className="px-6 pt-16 pb-12 bg-slate-50 rounded-b-[60px] text-center border-b border-slate-100 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-28 h-28 bg-primary rounded-[40px] flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-primary/30 border-4 border-white animate-in zoom-in duration-500">
            {user?.fullName[0] || 'F'}
          </div>
          <div className="absolute bottom-1 right-1 w-10 h-10 bg-secondary rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-lg">
            <ShieldCheck size={20} />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-1">{user?.fullName || 'Farmer Name'}</h2>
        <p className="text-slate-400 text-sm font-medium flex items-center justify-center space-x-2">
          <span>{user?.village || 'Village XYZ'}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>{user?.phoneNumber || '+91 9123456789'}</span>
        </p>

        <div className="mt-8 bg-white px-6 py-2 rounded-full shadow-sm border border-slate-200 flex items-center space-x-2">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Trust Score:</span>
          <span className="text-sm font-black text-slate-800">92%</span>
          <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[8px] font-black uppercase border border-emerald-100 tracking-tighter shadow-sm">Verified</div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            onClick={item.action}
            className="w-full flex items-center justify-between p-5 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all active:scale-98 group"
          >
            <div className="flex items-center space-x-5">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", item.color)}>
                <item.icon size={24} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-slate-800 leading-none mb-1 group-hover:text-primary transition-colors">{item.label}</h4>
                <p className="text-xs text-slate-400 font-medium">{item.sub}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-300 group-hover:text-primary transition-colors" />
          </button>
        ))}

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-between p-5 rounded-[32px] bg-red-50 border border-red-100 mt-8 active:scale-98 transition-all group"
        >
          <div className="flex items-center space-x-5">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-red-500 shadow-sm">
              <LogOut size={24} />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-red-600 leading-none">Logout</h4>
              <p className="text-xs text-red-400 font-medium">Switch Account</p>
            </div>
          </div>
        </button>
      </div>

      <div className="p-8 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">KiSaaN v1.2.0</p>
      </div>
    </div>
  );
}
