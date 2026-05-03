import { motion } from 'motion/react';
import { Sprout } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-dark text-white p-6 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
      
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 12, stiffness: 200 }}
        className="bg-white p-6 rounded-3xl shadow-2xl mb-8"
      >
        <Sprout size={64} className="text-primary" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <h1 className="text-5xl font-black tracking-tighter mb-2">KiSaaN</h1>
        <p className="text-white/80 font-bold text-sm uppercase tracking-[0.3em]">Farm & Carbon</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 flex flex-col items-center space-y-4"
      >
        <div className="flex space-x-2">
          {['Farm', 'Income', 'Carbon'].map((word, i) => (
            <motion.span 
              key={word}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.2 }}
              className="text-sm font-semibold text-white/90"
            >
              {word} {i < 2 && '→'}
            </motion.span>
          ))}
        </div>
        
        <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-full bg-secondary"
          />
        </div>
      </motion.div>
    </div>
  );
}
