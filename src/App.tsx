import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { AddExpense } from './components/AddExpense';
import { Insights } from './components/Insights';
import { Goals } from './components/Goals';
import { History } from './components/History';
import { Banks } from './components/Banks';
import { VoiceInput } from './components/VoiceInput';
import { AchievementUnlock } from './components/AchievementUnlock';
import { RightRail } from './components/RightRail';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [achievementToShow, setAchievementToShow] = useState<any>(null);
  const [hasShownWelcomeAchievement, setHasShownWelcomeAchievement] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightRailCollapsed, setRightRailCollapsed] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Show welcome achievement after 5 seconds on first load
  useEffect(() => {
    if (!hasShownWelcomeAchievement) {
      const timer = setTimeout(() => {
        setAchievementToShow({
          name: 'Coffee Cutter',
          icon: '☕',
          description: 'You skipped 5 coffee buys → saved ₹650',
          savedAmount: 650,
        });
        setHasShownWelcomeAchievement(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [hasShownWelcomeAchievement]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleNavigate = (view: string) => {
    if (view === 'add-expense') {
      setShowAddExpense(true);
    } else {
      setActiveView(view);
    }
  };

  const handleAchievementClick = (achievement: any) => {
    setAchievementToShow(achievement);
  };

  const handleVoiceSave = (transcript: string, category: string, amount: number) => {
    console.log('Voice expense saved:', { transcript, category, amount });
    setShowVoiceInput(false);
    setShowAddExpense(false);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'insights':
        return <Insights />;
      case 'goals':
        return <Goals onAchievementClick={handleAchievementClick} />;
      case 'history':
        return <History />;
      case 'banks':
        return <Banks />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div 
      className="min-h-screen text-foreground relative"
      style={{
        background: isDark 
          ? 'radial-gradient(circle at 50% 0%, #1E1E24 0%, #0D0D10 100%)'
          : '#FFFFFF',
      }}
    >
      {/* Desktop Layout: Fixed Nav + Fluid Center + Fixed Right Rail */}
      <div className="hidden lg:flex h-screen overflow-hidden">
        {/* Left Sidebar - Fixed 240px (or 64px when collapsed) */}
        <Sidebar 
          activeView={activeView} 
          onNavigate={handleNavigate}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Navbar */}
          <Navbar isDark={isDark} toggleTheme={toggleTheme} />

          {/* Scrollable Content with Right Rail */}
          <div className="flex-1 flex overflow-hidden">
            {/* Center Dashboard - Fluid 840-1120px */}
            <main 
              className="flex-1 overflow-y-auto p-6"
              style={{
                maxWidth: rightRailCollapsed ? '1120px' : '1120px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              <div className="max-w-[1120px] mx-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeView}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderView()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>

            {/* Right Rail - Fixed 280px (or 0px when collapsed) */}
            <RightRail 
              collapsed={rightRailCollapsed}
              onToggleCollapse={() => setRightRailCollapsed(!rightRailCollapsed)}
            />
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        {/* Content Area */}
        <main className="flex-1 p-4 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile: Bottom Navigation */}
        <BottomNav activeView={activeView} onNavigate={handleNavigate} />
      </div>

      {/* Modals & Overlays */}
      <AddExpense 
        isOpen={showAddExpense} 
        onClose={() => setShowAddExpense(false)} 
        onVoiceClick={() => {
          setShowAddExpense(false);
          setShowVoiceInput(true);
        }}
      />

      <VoiceInput 
        isOpen={showVoiceInput} 
        onClose={() => setShowVoiceInput(false)}
        onSave={handleVoiceSave}
      />

      <AchievementUnlock
        isOpen={achievementToShow !== null}
        onClose={() => setAchievementToShow(null)}
        achievement={achievementToShow}
      />

      {/* Background gradient effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            background: isDark
              ? 'radial-gradient(circle at 50% 0%, rgba(127, 90, 240, 0.15) 0%, transparent 50%)'
              : 'radial-gradient(circle at 50% 0%, rgba(127, 90, 240, 0.05) 0%, transparent 50%)',
          }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        />
      </div>

      {/* Custom scrollbar styles */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </div>
  );
}
