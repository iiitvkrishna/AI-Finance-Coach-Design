import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, TrendingUp, Target, Sparkles } from 'lucide-react';
import { Spendometer } from './Spendometer';
import { CategoryChip } from './CategoryChip';
import { categories, monthlyBudget, currentSpend, spendPercentage } from '../lib/mock-data';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

const springConfig = { stiffness: 280, damping: 22 };

export function Dashboard({ onNavigate }: DashboardProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const quickActions = [
    { id: 'add', label: 'Add Expense', icon: Plus, gradient: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)', action: () => onNavigate('add-expense') },
    { id: 'insights', label: 'Insights', icon: TrendingUp, gradient: 'linear-gradient(135deg, #5FB3F9 0%, #7F5AF0 100%)', action: () => onNavigate('insights') },
    { id: 'goals', label: 'Goals', icon: Target, gradient: 'linear-gradient(135deg, #2CB67D 0%, #5FB3F9 100%)', action: () => onNavigate('goals') },
    { id: 'tips', label: 'AI Tips', icon: Sparkles, gradient: 'linear-gradient(135deg, #FFCC46 0%, #EF4565 100%)', action: () => onNavigate('insights') },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Spendometer - 12-col, 180h */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', ...springConfig }}
      >
        <Spendometer current={currentSpend} budget={monthlyBudget} percentage={spendPercentage} />
      </motion.div>

      {/* Category Chips - Horizontal scroll, 3.5 visible */}
      <div>
        <h3 className="mb-4 px-1">Categories</h3>
        <div 
          className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory"
          style={{ 
            scrollSnapType: 'x mandatory',
            scrollPaddingLeft: '4px',
          }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="snap-start"
            >
              <CategoryChip
                category={category}
                isActive={activeCategory === category.id}
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions - 2×2 grid, 64×64 */}
      <div>
        <h3 className="mb-4 px-1">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: index * 0.05,
                type: 'spring',
                ...springConfig
              }}
              whileHover={{ 
                scale: 1.05, 
                y: -4,
                boxShadow: '0 8px 24px rgba(127, 90, 240, 0.3)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={action.action}
              className="h-28 rounded-2xl relative overflow-hidden shadow-lg transition-shadow cursor-pointer"
              style={{
                background: action.gradient,
              }}
            >
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center gap-2 text-white">
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <action.icon className="w-7 h-7" />
                </motion.div>
                <span className="text-sm font-medium">{action.label}</span>
              </div>

              {/* Shimmer effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent Activity / Smart Insights */}
      <div>
        <h3 className="mb-4 px-1">Smart Insights</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* Insight 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-4 relative overflow-hidden group cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="p-2 rounded-lg shrink-0"
                style={{ background: 'rgba(95, 179, 249, 0.2)' }}
              >
                <TrendingUp className="w-5 h-5 text-[#5FB3F9]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm mb-1">Spending Trend</p>
                <p className="text-xs opacity-60">
                  You're spending 15% less than last month. Keep it up! 🎉
                </p>
              </div>
            </div>
          </motion.div>

          {/* Insight 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass rounded-xl p-4 relative overflow-hidden group cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="p-2 rounded-lg shrink-0"
                style={{ background: 'rgba(255, 204, 70, 0.2)' }}
              >
                <Sparkles className="w-5 h-5 text-[#FFCC46]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm mb-1">AI Suggestion</p>
                <p className="text-xs opacity-60">
                  Skip 2 coffee runs → reach Goa trip 2 days earlier! ☕✈️
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
