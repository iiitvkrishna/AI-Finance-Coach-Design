import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { ConnectedAccounts } from './ConnectedAccounts';
import { StreakThermometer } from './StreakThermometer';
import { AITipPill } from './AITipPill';

interface RightRailProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const springConfig = { stiffness: 280, damping: 22 };

export function RightRail({ collapsed, onToggleCollapse }: RightRailProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Defer rendering to prevent initial load timeout
    const timer = setTimeout(() => setIsReady(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <motion.aside
      initial={false}
      animate={{ 
        width: collapsed ? 0 : 280,
        opacity: collapsed ? 0 : 1,
      }}
      transition={{ type: 'spring', ...springConfig }}
      className="h-full flex-col glass border-l shrink-0 relative overflow-hidden"
      style={{
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        display: collapsed ? 'none' : 'flex',
      }}
    >
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto right-rail-scroll p-4 space-y-4">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="space-y-4"
            >
              {/* Connected Accounts */}
              <ConnectedAccounts />

              {/* Streak Thermometer */}
              <StreakThermometer />

              {/* AI Tip Pill */}
              <AITipPill />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse Toggle */}
      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: 'rgba(127, 90, 240, 0.1)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggleCollapse}
        className={`
          absolute -left-3 top-20 w-6 h-6 rounded-full glass
          flex items-center justify-center border-2 border-border/50
          hover:border-[#7F5AF0]/50 transition-colors z-50
        `}
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <motion.div
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRight className="w-3 h-3" />
        </motion.div>
      </motion.button>
    </motion.aside>
  );
}
