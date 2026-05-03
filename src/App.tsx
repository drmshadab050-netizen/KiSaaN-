/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  History, 
  TrendingUp, 
  BookOpen, 
  Settings, 
  Plus,
  Camera,
  LogOut,
  Bell,
  Map as MapIcon,
  User as UserIcon,
  ChevronRight,
  ShieldCheck,
  Languages
} from 'lucide-react';
import { User, Activity, Language } from './types';
import { cn } from './lib/utils';

// Screens
import SplashScreen from './components/screens/SplashScreen';
import LoginScreen from './components/screens/LoginScreen';
import OnboardingScreen from './components/screens/OnboardingScreen';
import Dashboard from './components/screens/Dashboard';
import ActivityLogging from './components/screens/ActivityLogging';
import ActivityHistory from './components/screens/ActivityHistory';
import EarningsScreen from './components/screens/EarningsScreen';
import LearningScreen from './components/screens/LearningScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import CameraScreen from './components/screens/CameraScreen';
import SetupComplete from './components/screens/SetupComplete';
import Notifications from './components/screens/Notifications';
import AdminPanel from './components/screens/AdminPanel';

type Screen = 
  | 'splash' 
  | 'login' 
  | 'onboarding' 
  | 'setup-complete'
  | 'dashboard' 
  | 'history' 
  | 'earnings' 
  | 'learning' 
  | 'profile' 
  | 'logging' 
  | 'camera'
  | 'notifications'
  | 'admin';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>('hindi');
  const [lastCapturedPhoto, setLastCapturedPhoto] = useState<string | null>(null);

  // Simulation of auth state
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => setCurrentScreen('login'), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = (phone: string) => {
    // Mock login
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = (userData: Partial<User>) => {
    const newUser: User = {
      uid: 'u1',
      fullName: userData.fullName || 'Farmer Name',
      village: userData.village || 'Village XYZ',
      farmingExperience: userData.farmingExperience || '2-5 yrs',
      phoneNumber: '9112345678',
      role: 'farmer',
      language: language,
      trustScore: 85,
      totalEarnings: 1250,
      totalCarbonCredits: 42,
      createdAt: new Date().toISOString(),
      ...userData
    };
    setUser(newUser);
    setCurrentScreen('setup-complete');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen onComplete={() => setCurrentScreen('login')} />;
      case 'login': return <LoginScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} />;
      case 'onboarding': return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case 'setup-complete': return <SetupComplete user={user} onNavigate={setCurrentScreen} />;
      case 'dashboard': return <Dashboard user={user} onNavigate={setCurrentScreen} />;
      case 'history': return <ActivityHistory onNavigate={setCurrentScreen} />;
      case 'earnings': return <EarningsScreen user={user} onNavigate={setCurrentScreen} />;
      case 'learning': return <LearningScreen onNavigate={setCurrentScreen} />;
      case 'profile': return <ProfileScreen user={user} onNavigate={setCurrentScreen} onLogout={() => { setUser(null); setCurrentScreen('login'); }} />;
      case 'logging': return <ActivityLogging onNavigate={setCurrentScreen} onCapture={() => setCurrentScreen('camera')} photo={lastCapturedPhoto} />;
      case 'camera': return <CameraScreen onCapture={(photoData) => { setLastCapturedPhoto(photoData || 'mock-photo-uri'); setCurrentScreen('logging'); }} onBack={() => setCurrentScreen('logging')} />;
      case 'notifications': return <Notifications onBack={() => setCurrentScreen('dashboard')} />;
      case 'admin': return <AdminPanel onBack={() => setCurrentScreen('profile')} />;
      default: return <Dashboard user={user} onNavigate={setCurrentScreen} />;
    }
  };

  // Nav Bar (visible on main app screens)
  const showNav = ['dashboard', 'history', 'earnings', 'learning', 'profile'].includes(currentScreen);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden shadow-2xl relative border-x border-slate-200">
      <main className="flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {showNav && (
        <nav className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 flex items-center justify-around px-2 z-50">
          <NavButton active={currentScreen === 'dashboard'} icon={<Home size={24} />} label="Home" onClick={() => setCurrentScreen('dashboard')} />
          <NavButton active={currentScreen === 'history'} icon={<History size={24} />} label="Logs" onClick={() => setCurrentScreen('history')} />
          
          <div className="relative -top-6">
            <button 
              onClick={() => setCurrentScreen('logging')}
              className="bg-primary hover:bg-primary-dark text-white p-4 rounded-full shadow-lg shadow-primary/30 transition-transform active:scale-95"
            >
              <Plus size={28} />
            </button>
          </div>

          <NavButton active={currentScreen === 'earnings'} icon={<TrendingUp size={24} />} label="Earnings" onClick={() => setCurrentScreen('earnings')} />
          <NavButton active={currentScreen === 'profile'} icon={<UserIcon size={24} />} label="Profile" onClick={() => setCurrentScreen('profile')} />
        </nav>
      )}
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center space-y-0.5 transition-colors",
        active ? "text-primary" : "text-slate-400"
      )}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
      {active && <motion.div layoutId="nav-pill" className="w-1 h-1 bg-primary rounded-full mt-0.5" />}
    </button>
  );
}
