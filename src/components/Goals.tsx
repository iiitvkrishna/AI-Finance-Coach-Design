import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { goals } from '../lib/mock-data';
import { AchievementBadges } from './AchievementBadges';

interface GoalsProps {
  onAchievementClick?: (achievement: any) => void;
}

export function Goals({ onAchievementClick }: GoalsProps) {
  return (
    <div className="space-y-6 pb-8">
      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal, index) => {
          const percentage = Math.round((goal.current / goal.target) * 100);
          const circumference = 2 * Math.PI * 32;
          const offset = circumference - (percentage / 100) * circumference;

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                {/* Progress Ring */}
                <div className="relative w-18 h-18 flex-shrink-0">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="36"
                      cy="36"
                      r="32"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      className="opacity-10"
                    />
                    <motion.circle
                      cx="36"
                      cy="36"
                      r="32"
                      stroke="#2CB67D"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: offset }}
                      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 + 0.3 }}
                      style={{
                        filter: 'drop-shadow(0 0 6px #2CB67D40)',
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xl">
                    {goal.icon}
                  </div>
                </div>

                {/* Goal Info */}
                <div className="flex-1">
                  <h4 className="mb-1">{goal.name}</h4>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-mono text-lg">₹{goal.current.toLocaleString('en-IN')}</span>
                    <span className="text-sm opacity-60">/ ₹{goal.target.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#2CB67D] to-[#5FB3F9]"
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 + 0.3 }}
                      />
                    </div>
                    <span className="text-xs opacity-60 font-mono">{percentage}%</span>
                  </div>

                  {/* Micro-nudge */}
                  {percentage < 100 && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                      className="mt-3 text-xs text-[#FFCC46]"
                    >
                      Skip Swiggy today → +₹200
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Achievement Badges */}
      <AchievementBadges onBadgeClick={onAchievementClick} />

      {/* Create Goal CTA */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl
                   bg-gradient-to-br from-[#7F5AF0] to-[#2CB67D]
                   flex items-center justify-center text-white z-30"
        style={{
          boxShadow: '0 8px 24px rgba(127, 90, 240, 0.4)',
        }}
      >
        <Plus className="w-6 h-6" />
      </motion.button>
    </div>
  );
}
