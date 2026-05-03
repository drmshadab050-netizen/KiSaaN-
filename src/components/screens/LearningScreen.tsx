import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Play, 
  Clock, 
  Award, 
  ChevronRight, 
  BookOpen,
  Lock,
  Search,
  Sparkles
} from 'lucide-react';
import { cn } from '../../lib/utils';

export default function LearningScreen({ onNavigate }: { onNavigate: (s: any) => void }) {
  const courses = [
    { title: "Reduce Chemical Use", duration: "12 min", points: "₹10", color: "bg-emerald-50 text-emerald-600", completed: false },
    { title: "Water Saving Techniques", duration: "8 min", points: "₹50", color: "bg-blue-50 text-blue-600", completed: true },
    { title: "Crop Rotation Guide", duration: "15 min", points: "₹15", color: "bg-amber-50 text-amber-600", completed: false },
    { title: "Low-Tillage Benefits", duration: "10 min", points: "₹20", color: "bg-purple-50 text-purple-600", completed: false, locked: true },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      <header className="px-6 pt-12 pb-6 bg-slate-50 border-b border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <button onClick={() => onNavigate('dashboard')} className="p-1 -ml-1 text-slate-400">
              <ArrowLeft size={24} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 leading-none">Learn & Earn</h2>
          </div>
          <button className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-400">
            <Search size={20} />
          </button>
        </div>

        <div className="bg-gradient-to-br from-secondary/10 to-amber-100/50 rounded-3xl p-5 border border-secondary/10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-secondary shadow-sm">
              <Award size={28} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-1 leading-none">Your Rewards</p>
              <h4 className="text-xl font-black text-slate-900 leading-none">240 <span className="text-xs font-bold text-slate-400">Pts</span></h4>
            </div>
          </div>
          <button className="bg-white px-4 py-2 rounded-xl text-secondary text-xs font-black shadow-sm border border-secondary/10 uppercase tracking-widest active:scale-95 transition-all">Redeem</button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 pb-32">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-0 flex items-center space-x-2">
              <Sparkles size={14} className="text-secondary" />
              <span>Recommended Clips</span>
            </h3>
          </div>
          
          <div className="space-y-4">
            {courses.map((course, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.01 }}
                className={cn(
                  "p-5 rounded-[32px] border flex items-center justify-between transition-all group",
                  course.locked ? "opacity-60 bg-slate-50 border-slate-100" : "bg-white border-slate-100 shadow-sm hover:shadow-md"
                )}
              >
                <div className="flex items-center space-x-5">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center relative shadow-inner", course.color)}>
                    {course.locked ? <Lock size={20} /> : <Play size={24} fill="currentColor" className="ml-1" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 leading-tight mb-1 group-hover:text-primary transition-colors">{course.title}</h4>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-1 text-[10px] text-slate-400 font-bold">
                        <Clock size={10} />
                        <span>{course.duration}</span>
                      </span>
                      <span className="text-[10px] font-black text-secondary uppercase tracking-widest">{course.points} Points</span>
                    </div>
                  </div>
                </div>
                {course.completed ? (
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                    <Award size={16} />
                  </div>
                ) : (
                  <ChevronRight size={20} className={cn("text-slate-300", !course.locked && "group-hover:text-primary")} />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-primary/5 rounded-[40px] p-8 text-center border-2 border-dashed border-primary/20">
          <BookOpen size={40} className="text-primary mx-auto mb-4 opacity-50" />
          <h4 className="text-lg font-bold text-slate-800 mb-2">More coming soon!</h4>
          <p className="text-slate-500 text-sm">We are adding regional language guides for soil health and organic farming.</p>
        </section>
      </div>
    </div>
  );
}
