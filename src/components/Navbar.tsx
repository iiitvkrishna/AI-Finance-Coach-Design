import { Bell, Moon, Sun } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { motion } from 'motion/react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const springConfig = { stiffness: 280, damping: 22 };

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', ...springConfig }}
      className="h-16 flex items-center justify-between px-6 glass border-b sticky top-0 z-40"
      style={{
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
    >
      <div className="flex items-center gap-4">
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <Avatar className="w-10 h-10 ring-2 ring-offset-2 ring-offset-background"
            style={{
              ringColor: '#7F5AF0',
            }}
          >
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aditi" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          {/* Online indicator */}
          <motion.div
            className="absolute bottom-0 right-0 w-3 h-3 bg-[#2CB67D] rounded-full border-2 border-background"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <div className="hidden sm:block">
          <p className="text-sm">
            {greeting}, <span className="font-medium bg-gradient-to-r from-[#7F5AF0] to-[#2CB67D] bg-clip-text text-transparent">Aditi</span>
          </p>
          <p className="text-xs opacity-60">Let's manage your finances smartly</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: 12 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2.5 rounded-xl glass hover:bg-white/10 transition-colors relative overflow-hidden group"
          aria-label="Toggle theme"
        >
          <motion.div
            initial={false}
            animate={{ rotate: isDark ? 0 : 180, scale: isDark ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon className="w-5 h-5" />
          </motion.div>
          <motion.div
            initial={false}
            animate={{ rotate: isDark ? 180 : 0, scale: isDark ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sun className="w-5 h-5" />
          </motion.div>
          <div className="w-5 h-5 opacity-0" />
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2.5 rounded-xl glass hover:bg-white/10 transition-colors group"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <motion.span 
            className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4565] rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          {/* Notification count badge */}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-[#EF4565] to-[#FFCC46] rounded-full flex items-center justify-center text-[10px] font-mono text-white"
          >
            3
          </motion.span>
        </motion.button>
      </div>
    </motion.nav>
  );
}
