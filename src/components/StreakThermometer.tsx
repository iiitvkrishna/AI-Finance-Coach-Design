import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

const springConfig = { stiffness: 280, damping: 22 };

export function StreakThermometer() {
  const currentStreak = 7;
  const maxStreak = 7;
  const fillPercentage = (currentStreak / maxStreak) * 100;
  
  // Determine color based on streak progress
  const getStreakColor = () => {
    if (fillPercentage >= 80) return '#2CB67D';
    if (fillPercentage >= 50) return '#FFCC46';
    return '#EF4565';
  };

  return (
    <div className="glass-60 rounded-xl p-4 space-y-4 group relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Flame className="w-4 h-4 text-[#EF4565]" />
        <p className="text-xs opacity-60">{currentStreak}-day streak</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Vertical Thermometer - Exactly 16×80 */}
        <div className="relative rounded-full overflow-hidden" style={{ width: '16px', height: '80px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
          {/* Fill with gradient */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-full"
            style={{
              background: 'linear-gradient(to top, #2CB67D 0%, #FFCC46 50%, #EF4565 100%)',
              boxShadow: `0 0 8px ${getStreakColor()}80`,
            }}
            initial={{ height: '0%' }}
            animate={{ height: `${fillPercentage}%` }}
            transition={{ 
              type: 'spring',
              ...springConfig,
              delay: 0.2
            }}
          />
        </div>

        {/* Flame Icons - 7 inline, filled vs outline */}
        <div className="flex-1 space-y-1">
          {[...Array(maxStreak)].map((_, i) => {
            const dayNumber = maxStreak - i;
            const isAchieved = dayNumber <= currentStreak;

            return (
              <motion.div 
                key={i} 
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 12 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  {isAchieved ? (
                    <Flame className="w-3.5 h-3.5 text-[#EF4565] fill-[#EF4565]" />
                  ) : (
                    <Flame className="w-3.5 h-3.5 text-gray-500 opacity-20" />
                  )}
                </motion.div>
                <span className={`text-[10px] font-mono ${isAchieved ? 'opacity-80' : 'opacity-30'}`}>
                  Day {dayNumber}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sparkle effect on hover */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFCC46] rounded-full"
            style={{
              top: `${20 + i * 30}%`,
              left: `${30 + (i % 2) * 40}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1,
              delay: i * 0.2,
              repeat: Infinity,
              repeatDelay: 1.5,
            }}
          />
        ))}
      </div>

      {/* Achievement Message */}
      {currentStreak === maxStreak && (
        <motion.div 
          className="text-center pt-2 border-t border-white/10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[10px] text-[#2CB67D]">🎉 Perfect week!</p>
        </motion.div>
      )}
    </div>
  );
}
