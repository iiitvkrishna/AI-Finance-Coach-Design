import { motion } from 'motion/react';
import { Home, TrendingUp, Target, History } from 'lucide-react';

interface BottomNavProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

export function BottomNav({ activeView, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="lg:hidden fixed bottom-0 left-0 right-0 glass border-t z-40 pb-safe"
    >
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full"
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  color: isActive ? '#7F5AF0' : 'currentColor',
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <item.icon className="w-5 h-5" />
              </motion.div>
              <span
                className={`text-[10px] transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-60'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full
                             bg-gradient-to-r from-[#7F5AF0] to-[#2CB67D]"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
