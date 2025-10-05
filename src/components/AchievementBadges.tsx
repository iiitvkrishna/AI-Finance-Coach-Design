import { motion } from 'motion/react';
import { Lock } from 'lucide-react';
import { achievements } from '../lib/mock-data';

interface AchievementBadgesProps {
  onBadgeClick?: (achievement: any) => void;
}

export function AchievementBadges({ onBadgeClick }: AchievementBadgesProps) {
  const earnedCount = achievements.filter(a => a.earned).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3>Earned Badges</h3>
        <span className="text-sm opacity-60 font-mono">
          {earnedCount} / {achievements.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-white/10 dark:bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#7F5AF0] to-[#2CB67D]"
          initial={{ width: 0 }}
          animate={{ width: `${(earnedCount / achievements.length) * 100}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-4 gap-3">
        {achievements.map((achievement, index) => (
          <motion.button
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={achievement.earned ? { scale: 1.1, y: -4 } : {}}
            whileTap={achievement.earned ? { scale: 0.95 } : {}}
            onClick={() => achievement.earned && onBadgeClick?.(achievement)}
            className={`
              aspect-square rounded-2xl flex flex-col items-center justify-center gap-1
              relative overflow-hidden group transition-all
              ${achievement.earned
                ? 'holographic shadow-lg cursor-pointer'
                : 'bg-white/5 dark:bg-white/5 opacity-40 cursor-not-allowed'
              }
            `}
            disabled={!achievement.earned}
          >
            {/* Badge Icon */}
            <span className={`text-2xl ${achievement.earned ? '' : 'grayscale'}`}>
              {achievement.earned ? achievement.icon : ''}
            </span>

            {/* Lock Icon for locked badges */}
            {!achievement.earned && (
              <Lock className="w-5 h-5 opacity-40" />
            )}

            {/* Badge Name (Tooltip on hover) */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1
                            bg-card rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100
                            transition-opacity pointer-events-none z-20 shadow-lg border border-border">
              <p className="font-medium">{achievement.name}</p>
              {achievement.earned && achievement.savedAmount > 0 && (
                <p className="text-[#2CB67D] font-mono">₹{achievement.savedAmount} saved</p>
              )}
            </div>

            {/* Sparkle effect on hover for earned badges */}
            {achievement.earned && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-[#FFCC46] rounded-full"
                    style={{
                      top: `${30 + i * 20}%`,
                      left: `${20 + i * 30}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Bottom Info */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xs text-center opacity-60 pt-2"
      >
        Complete challenges to unlock more badges and save money!
      </motion.p>
    </motion.div>
  );
}
