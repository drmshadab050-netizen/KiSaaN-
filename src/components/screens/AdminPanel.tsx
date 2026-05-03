import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MapPin, 
  User,
  LayoutDashboard,
  Users,
  Database,
  Search
} from 'lucide-react';
import { cn } from '../../lib/utils';

const MOCK_PENDING_ACTIVITIES = [
  {
    id: 'act_1',
    farmer: 'Ram Singh',
    activity: 'Irrigation',
    photo: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=200',
    location: 'Village: Kharar, 30.7333° N, 76.6500° E',
    time: 'Today, 10:30 AM',
    status: 'pending'
  },
  {
    id: 'act_2',
    farmer: 'Sunita Devi',
    activity: 'Fertilizer',
    photo: 'https://images.unsplash.com/photo-1595841055318-6878b3074075?auto=format&fit=crop&q=80&w=200',
    location: 'Village: Kharar, 30.7333° N, 76.6500° E',
    time: 'Today, 08:15 AM',
    status: 'pending'
  }
];

export default function AdminPanel({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'verification' | 'farmers' | 'engine'>('verification');
  const [pendingItems, setPendingItems] = useState(MOCK_PENDING_ACTIVITIES);

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setPendingItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="h-full bg-slate-50 flex flex-col">
      <header className="p-6 pb-4 bg-white border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-900 active:scale-90 transition-all border border-slate-100"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight leading-none">Admin Console</h2>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">KiSaaN Backend v1.2</span>
          </div>
        </div>
        <ShieldCheck className="text-primary" size={28} />
      </header>

      {/* Admin Tabs */}
      <div className="bg-white p-2 flex space-x-1 border-b border-slate-100">
        {[
          { id: 'verification', label: 'Verify', icon: ShieldCheck },
          { id: 'farmers', label: 'Farmers', icon: Users },
          { id: 'engine', label: 'Engine', icon: Database }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold transition-all text-xs uppercase tracking-widest",
              activeTab === tab.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:bg-slate-50"
            )}
          >
            <tab.icon size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'verification' && (
          <>
            <div className="bg-white p-4 rounded-[32px] border border-slate-200 flex items-center space-x-3">
              <Search className="text-slate-300" size={20} />
              <input 
                type="text" 
                placeholder="Search activity or farmer ID..." 
                className="bg-transparent border-none outline-none text-sm font-medium text-slate-700 w-full"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Pending Approvals ({pendingItems.length})</h3>
              
              {pendingItems.length === 0 ? (
                <div className="bg-white p-12 rounded-[40px] text-center border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="font-bold text-slate-700">All caught up!</p>
                  <p className="text-xs text-slate-400">No pending activity verifications.</p>
                </div>
              ) : (
                pendingItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-5 rounded-[40px] border border-slate-100 shadow-sm space-y-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                          <User size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.farmer}</h4>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.activity}</span>
                        </div>
                      </div>
                      <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Pending
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-square rounded-3xl overflow-hidden bg-slate-50 relative group">
                        <img src={item.photo} alt="Verification" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Search className="text-white" size={24} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                          <p className="text-[10px] text-slate-500 font-medium leading-tight">{item.location}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock size={14} className="text-primary shrink-0" />
                          <p className="text-[10px] text-slate-500 font-medium leading-tight">{item.time}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button 
                        onClick={() => handleAction(item.id, 'reject')}
                        className="flex-1 bg-slate-50 text-slate-500 font-black py-4 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs uppercase tracking-widest border border-slate-100"
                      >
                        <XCircle size={16} />
                        <span>Reject</span>
                      </button>
                      <button 
                        onClick={() => handleAction(item.id, 'approve')}
                        className="flex-1 bg-primary text-white font-black py-4 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs uppercase tracking-widest shadow-lg shadow-primary/20"
                      >
                        <CheckCircle2 size={16} />
                        <span>Approve</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </>
        )}

        {activeTab === 'farmers' && (
          <div className="bg-white p-8 rounded-[40px] text-center border border-slate-100 italic text-slate-400">
            Farmer Management View (WIP)
          </div>
        )}

        {activeTab === 'engine' && (
          <div className="bg-white p-8 rounded-[40px] text-center border border-slate-100 italic text-slate-400">
            Carbon Engine Config (WIP)
          </div>
        )}
      </div>
    </div>
  );
}
