import { motion, AnimatePresence } from 'motion/react';
import { Home, TrendingUp, Target, History, CreditCard, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const springConfig = { stiffness: 280, damping: 22 };

export function Sidebar({ activeView, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'history', label: 'History', icon: History },
    { id: 'banks', label: 'Banks', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ type: 'spring', ...springConfig }}
      className="h-screen flex flex-col glass border-r shrink-0 relative"
      style={{
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
    >
      {/* Logo */}
      <div className={`border-b border-border/50 flex items-center ${collapsed ? 'justify-center p-4' : 'p-6'}`}>
        <motion.div 
          className="flex items-center gap-3"
          layout
        >
          <motion.div 
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
            }}
            whileHover={{ scale: 1.05 }}
            layout
          >
            <span className="text-xl">💰</span>
          </motion.div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="whitespace-nowrap">FinanceAI</h2>
                <p className="text-xs opacity-60 whitespace-nowrap">Smart Coach</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 space-y-2 overflow-y-auto ${collapsed ? 'p-2' : 'p-4'}`}>
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: collapsed ? 0 : 4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center gap-3 rounded-xl
                transition-all relative overflow-hidden group
                ${collapsed ? 'justify-center p-3' : 'px-4 py-3'}
                ${isActive
                  ? 'text-white'
                  : 'hover:bg-white/5'
                }
              `}
              title={collapsed ? item.label : undefined}
            >
              {/* Active background gradient */}
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                    opacity: 0.2,
                  }}
                  transition={{ type: 'spring', ...springConfig }}
                />
              )}
              {isActive && (
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                    boxShadow: '0 0 16px rgba(127, 90, 240, 0.4)',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              
              <item.icon className={`w-5 h-5 shrink-0 relative z-10 ${isActive ? 'text-white' : ''}`} />
              
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`text-sm whitespace-nowrap relative z-10 ${isActive ? 'text-white' : ''}`}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </nav>

      {/* Footer - Budget Summary */}
      {!collapsed && (
        <motion.div 
          className="p-4 border-t border-border/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="glass rounded-xl p-4">
            <p className="text-xs opacity-60 mb-2">Monthly Budget</p>
            <p className="font-mono">₹20,000</p>
            <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, #2CB67D 0%, #FFCC46 100%)',
                }}
                initial={{ width: 0 }}
                animate={{ width: '62%' }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Collapse Toggle */}
      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: 'rgba(127, 90, 240, 0.1)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggleCollapse}
        className={`
          absolute -right-3 top-20 w-6 h-6 rounded-full glass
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
          <ChevronLeft className="w-3 h-3" />
        </motion.div>
      </motion.button>
    </motion.aside>
  );
}
