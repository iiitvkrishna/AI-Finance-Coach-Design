import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect } from 'react';

interface SpendometerProps {
  current: number;
  budget: number;
  percentage: number;
}

const springConfig = { stiffness: 280, damping: 22 };

export function Spendometer({ current, budget, percentage }: SpendometerProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  useEffect(() => {
    const animation = animate(count, current, {
      duration: 1.5,
      ease: 'easeOut',
    });
    
    return animation.stop;
  }, [count, current]);

  // Calculate color based on percentage
  const getColor = (pct: number) => {
    if (pct < 50) return '#2CB67D'; // success
    if (pct < 75) return '#FFCC46'; // warning
    return '#EF4565'; // danger
  };

  const color = getColor(percentage);
  const circumference = 2 * Math.PI * 80;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', ...springConfig }}
      className="glass rounded-xl overflow-hidden"
      style={{ height: '180px' }}
    >
      <div className="h-full flex items-center justify-center gap-8 px-8">
        {/* Circular Progress */}
        <div className="relative shrink-0" style={{ width: '180px', height: '180px' }}>
          {/* Background circle */}
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="90"
              cy="90"
              r="80"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="opacity-10"
            />
            {/* Progress circle */}
            <motion.circle
              cx="90"
              cy="90"
              r="80"
              stroke={color}
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{
                filter: `drop-shadow(0 0 8px ${color}40)`,
              }}
            />
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div className="font-mono flex items-baseline gap-1">
              <span className="text-2xl opacity-80">₹</span>
              <motion.span className="text-4xl lg:text-5xl font-semibold">
                {rounded}
              </motion.span>
            </motion.div>
            <p className="text-xs opacity-60 font-mono mt-1">
              / ₹{budget.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-4 min-w-0">
          <div>
            <p className="text-xs opacity-60 mb-1">Current Period</p>
            <div className="flex items-baseline gap-2">
              <p className="font-mono text-2xl" style={{ color }}>
                {percentage}%
              </p>
              <span className="text-xs opacity-60">of budget used</span>
            </div>
          </div>

          {/* Mini progress bar */}
          <div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ 
                  background: `linear-gradient(90deg, #2CB67D 0%, ${color} 100%)`,
                  boxShadow: `0 0 8px ${color}40`,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
          </div>

          {/* Smart insight */}
          {percentage > 50 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-xs px-3 py-2 rounded-lg"
              style={{
                backgroundColor: `${color}15`,
                color: color,
              }}
            >
              {percentage > 90 
                ? '⚠️ Budget almost exceeded' 
                : percentage > 75 
                  ? '⚡ Approaching budget limit'
                  : '💡 On track, but watch Entertainment'}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
