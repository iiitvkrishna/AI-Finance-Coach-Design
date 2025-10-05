import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Flame } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { trendData, heatmapData } from '../lib/mock-data';

export function Insights() {
  const [activeTab, setActiveTab] = useState<'trends' | 'predictions' | 'heatmap'>('trends');

  const tabs = [
    { id: 'trends' as const, label: 'Trends' },
    { id: 'predictions' as const, label: 'Predictions' },
    { id: 'heatmap' as const, label: 'Heatmap' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Segmented Control */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-full p-1 flex gap-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 px-4 py-2 rounded-full text-sm transition-all
              ${activeTab === tab.id
                ? 'bg-[#7F5AF0] text-white shadow-lg'
                : 'hover:bg-white/5'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 space-y-4"
        >
          <h3>Spending Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7F5AF0" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7F5AF0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  stroke="currentColor"
                  className="text-xs opacity-60"
                  tickLine={false}
                />
                <YAxis
                  stroke="currentColor"
                  className="text-xs opacity-60"
                  tickLine={false}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(22, 22, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)',
                  }}
                  formatter={(value: number) => [`₹${value}`, 'Spent']}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#7F5AF0"
                  strokeWidth={2}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Predictions Tab */}
      {activeTab === 'predictions' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #EF4565 0%, #FF6B9D 100%)',
            }}
          >
            <div className="relative z-10">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-white mb-1">Budget Alert</h4>
                  <p className="text-white/90 text-sm">
                    At this rate you'll exceed budget by ₹2,000 on 28 Oct
                  </p>
                </div>
              </div>
              <motion.div
                className="text-white font-mono text-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Projected: ₹22,000
              </motion.div>
            </div>
          </motion.div>

          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-[#EF4565]" />
              <h4>Overspend Streak</h4>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono">3</span>
              <span className="text-sm opacity-60">days in a row 🔥</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Heatmap Tab */}
      {activeTab === 'heatmap' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="mb-4">Daily Spending Heatmap</h3>
          <div className="grid grid-cols-7 gap-2">
            {heatmapData.map((day) => {
              const intensity = Math.min(day.amount / 3000, 1);
              const color = intensity < 0.3 ? '#2CB67D' : intensity < 0.7 ? '#FFCC46' : '#EF4565';
              
              return (
                <motion.div
                  key={day.day}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: day.day * 0.02 }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  className="aspect-square rounded-lg cursor-pointer relative group"
                  style={{
                    backgroundColor: `${color}${Math.round(intensity * 255).toString(16).padStart(2, '0')}`,
                  }}
                >
                  {day.day === 4 && (
                    <div className="absolute inset-0 rounded-lg ring-2 ring-white" />
                  )}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1
                                  bg-card rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100
                                  transition-opacity pointer-events-none z-20 shadow-lg">
                    ₹{day.amount}
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-6 text-xs opacity-60">
            <span>Less</span>
            <div className="flex gap-1">
              {[0.2, 0.4, 0.6, 0.8, 1].map((opacity) => (
                <div
                  key={opacity}
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: `#7F5AF0${Math.round(opacity * 255).toString(16).padStart(2, '0')}` }}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
