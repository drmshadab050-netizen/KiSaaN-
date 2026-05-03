import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, MessageCircle, ArrowRight, Languages } from 'lucide-react';
import { Language } from '../../types';
import { cn } from '../../lib/utils';

export default function LoginScreen({ onLogin, language, setLanguage }: { 
  onLogin: (phone: string) => void, 
  language: Language, 
  setLanguage: (lang: Language) => void 
}) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleGetOtp = () => {
    if (phoneNumber.length >= 10) {
      setShowOtp(true);
    }
  };

  const handleVerify = () => {
    if (otp.every(d => d !== '')) {
      onLogin(phoneNumber);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white p-6">
      <div className="flex justify-end pt-4">
        <div className="relative group">
          <button className="flex items-center space-x-2 bg-slate-100 px-4 py-2 rounded-full text-slate-600 text-sm font-medium border border-slate-200">
            <Languages size={18} className="text-secondary" />
            <span className="capitalize">{language}</span>
            <ChevronDown size={14} />
          </button>
          <div className="absolute right-0 mt-2 w-32 bg-white rounded-2xl shadow-xl border border-slate-100 hidden group-hover:block z-10 overflow-hidden">
            {['hindi', 'english', 'local'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang as Language)}
                className={cn(
                  "w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors uppercase font-medium",
                  language === lang ? "text-primary bg-primary/5" : "text-slate-600"
                )}
              >
                {lang === 'hindi' ? 'हिंदी' : lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {showOtp ? "Enter OTP" : "Welcome to KiSaaN"}
          </h2>
          <p className="text-slate-500">
            {showOtp 
              ? `We sent a code to +91 ${phoneNumber}` 
              : "Login to track your activities and earn carbon rewards."}
          </p>
        </motion.div>

        {!showOtp ? (
          <div className="space-y-6">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium border-r border-slate-200 pr-3">
                +91
              </span>
              <input 
                type="tel"
                placeholder="Mobile Number"
                className="w-full pl-16 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-lg tracking-widest font-medium transition-all"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </div>

            <button 
              onClick={handleGetOtp}
              disabled={phoneNumber.length < 10}
              className="w-full bg-primary hover:bg-primary-dark disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center space-x-2"
            >
              <span>Get OTP</span>
              <ArrowRight size={20} />
            </button>

            <div className="relative py-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <span className="relative bg-white px-4 text-slate-400 text-sm uppercase tracking-widest font-bold">OR</span>
            </div>

            <button className="w-full bg-[#25D366] hover:bg-[#20bd5c] text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-500/20 transition-all flex items-center justify-center space-x-2">
              <MessageCircle size={22} />
              <span>Continue with WhatsApp</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-between space-x-4">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  maxLength={1}
                  className="w-full h-16 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  value={digit}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    if (!val) return;
                    const newOtp = [...otp];
                    newOtp[i] = val;
                    setOtp(newOtp);
                    if (i < 3) document.getElementById(`otp-${i+1}`)?.focus();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !otp[i] && i > 0) {
                      document.getElementById(`otp-${i-1}`)?.focus();
                    }
                  }}
                />
              ))}
            </div>

            <button 
              onClick={handleVerify}
              disabled={otp.some(d => !d)}
              className="w-full bg-primary hover:bg-primary-dark disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all"
            >
              Verify
            </button>

            <div className="text-center">
              <button className="text-primary font-bold text-sm uppercase tracking-wide py-2">
                Resend in 30s
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto text-center py-4">
        <p className="text-slate-400 text-[10px] uppercase tracking-tighter">
          By continuing, you agree to KiSaaN Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}
