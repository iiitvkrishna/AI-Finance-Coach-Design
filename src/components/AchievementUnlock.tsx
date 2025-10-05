import { motion, AnimatePresence } from 'motion/react';
import { X, Twitter, Trophy } from 'lucide-react';
import { Button } from './ui/button';

interface AchievementUnlockProps {
  isOpen: boolean;
  onClose: () => void;
  achievement: {
    name: string;
    icon: string;
    description: string;
    savedAmount: number;
  } | null;
}

export function AchievementUnlock({ isOpen, onClose, achievement }: AchievementUnlockProps) {
  if (!achievement) return null;

  const handleShare = () => {
    const text = `🎉 Just unlocked "${achievement.name}" and saved ₹${achievement.savedAmount}! #FinanceAI #SavingGoals`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 20, stiffness: 280 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50
                       w-[calc(100%-2rem)] max-w-sm"
          >
            <div className="relative glass rounded-3xl p-8 border-2"
              style={{
                borderImage: 'linear-gradient(135deg, #7F5AF0, #2CB67D) 1',
                borderImageSlice: 1,
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Sparkle Particles */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-[#FFCC46]"
                    initial={{
                      x: '50%',
                      y: '50%',
                      scale: 0,
                      opacity: 0,
                    }}
                    animate={{
                      x: `${50 + (Math.cos((i * Math.PI * 2) / 4) * 100)}%`,
                      y: `${50 + (Math.sin((i * Math.PI * 2) / 4) * 100)}%`,
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.15,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                    }}
                  />
                ))}
              </div>

              {/* Trophy Icon with 3D Rotation */}
              <motion.div
                initial={{
                  rotateY: -30,
                  scale: 0.8,
                  opacity: 0,
                }}
                animate={{
                  rotateY: 0,
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  type: 'spring',
                  damping: 15,
                  stiffness: 200,
                  duration: 0.6,
                }}
                className="w-20 h-20 mx-auto mb-6 flex items-center justify-center
                           rounded-full holographic shadow-2xl"
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <span className="text-5xl relative z-10">{achievement.icon}</span>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-2"
              >
                {achievement.name} Unlocked!
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center text-sm opacity-80 mb-6"
              >
                {achievement.description}
              </motion.p>

              {/* Reward Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  damping: 20,
                  stiffness: 280,
                  delay: 0.5,
                }}
                className="w-16 h-16 mx-auto mb-8 flex items-center justify-center
                           rounded-2xl holographic shadow-2xl"
              >
                <div className="text-center">
                  <p className="text-xs opacity-80">Saved</p>
                  <p className="font-mono">₹{achievement.savedAmount}</p>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex gap-3"
              >
                <Button
                  variant="outline"
                  onClick={handleShare}
                  className="flex-1"
                >
                  <Twitter className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  onClick={onClose}
                  className="flex-1"
                  style={{
                    background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                  }}
                >
                  Cool!
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
