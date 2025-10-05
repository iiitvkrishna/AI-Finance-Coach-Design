import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

const tips = [
  'Skip Swiggy today → Goa trip 2 days earlier',
  'Coffee at home saves ₹340/day → ₹10,200/month',
  'Walk instead of Uber → Save ₹280 + burn calories',
  'Cook dinner twice this week → Save ₹1,200',
  'Cancel unused subscriptions → Free up ₹800/month',
  'Share ride with colleague → Cut commute cost 50%',
];

export function AITipPill() {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 5000); // Change tip every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative h-10 rounded-full overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #5FB3F9 0%, #7F5AF0 100%)',
      }}
    >
      <div className="absolute inset-0 flex items-center px-4 gap-2">
        <Sparkles className="w-4 h-4 text-white flex-shrink-0" />
        
        <AnimatePresence mode="wait">
          <motion.p
            key={currentTipIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="text-xs text-white flex-1 truncate"
          >
            {tips[currentTipIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Subtle shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
    </div>
  );
}
