import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Download, X } from 'lucide-react';
import { expenses, categories } from '../lib/mock-data';
import { Input } from './ui/input';

export function History() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilters.length === 0 || selectedFilters.includes(expense.category);
    return matchesSearch && matchesFilter;
  });

  const toggleFilter = (categoryId: string) => {
    setSelectedFilters((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    }).format(date);
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-4"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="pl-11 bg-transparent border-none focus-visible:ring-0"
          />
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      >
        {categories.map((category) => {
          const isSelected = selectedFilters.includes(category.id);
          return (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleFilter(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap
                transition-all
                ${isSelected
                  ? 'bg-gradient-to-r from-[#7F5AF0] to-[#2CB67D] text-white shadow-lg'
                  : 'glass'
                }
              `}
            >
              <span>{category.emoji}</span>
              <span className="text-sm">{category.name}</span>
              {isSelected && <X className="w-3 h-3" />}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Expense List */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredExpenses.map((expense, index) => {
            const category = categories.find((c) => c.id === expense.category);
            const isAboveAvg = expense.avgComparison > 1;

            return (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="glass rounded-xl p-4"
              >
                <div className="flex items-center gap-4">
                  {/* Category Icon */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                    style={{
                      backgroundColor: `${category?.color}20`,
                    }}
                  >
                    {category?.emoji}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="truncate mb-1">{expense.name}</h4>
                    <p className="text-xs opacity-60 font-mono">
                      {formatDate(expense.date)} • {formatTime(expense.date)}
                    </p>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p
                      className="font-mono"
                      style={{
                        color: isAboveAvg ? '#EF4565' : 'currentColor',
                      }}
                    >
                      ₹{expense.amount}
                    </p>
                    {isAboveAvg && (
                      <p className="text-xs text-[#EF4565] mt-1">
                        +{Math.round((expense.avgComparison - 1) * 100)}% avg
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredExpenses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 opacity-40"
          >
            <p>No transactions found</p>
          </motion.div>
        )}
      </div>

      {/* Export Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full glass rounded-2xl p-4 flex items-center justify-center gap-2"
      >
        <Download className="w-5 h-5" />
        <span>Export Transactions</span>
      </motion.button>
    </div>
  );
}
