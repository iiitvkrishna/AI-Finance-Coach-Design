import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mic, Upload, Loader2 } from 'lucide-react';
import { CategoryChip } from './CategoryChip';
import { categories } from '../lib/mock-data';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface AddExpenseProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceClick: () => void;
}

export function AddExpense({ isOpen, onClose, onVoiceClick }: AddExpenseProps) {
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('food');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    onClose();
    setAmount('');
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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 lg:left-1/2 lg:-translate-x-1/2 lg:max-w-md
                       bg-card rounded-t-3xl lg:rounded-b-3xl lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2
                       shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-4 pb-2">
              <div className="w-12 h-1 bg-muted-foreground/20 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pb-4">
              <h2>Add Expense</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 pb-8 space-y-6">
              {/* Amount Input */}
              <div>
                <label className="block mb-2 text-sm opacity-60">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-mono opacity-60">
                    ₹
                  </span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-12 h-16 text-3xl font-mono border-b-2 border-t-0 border-x-0 rounded-none
                               bg-transparent focus-visible:ring-0 focus-visible:border-[#7F5AF0]"
                    placeholder="0"
                    autoFocus
                  />
                </div>
              </div>

              {/* Smart Category Selection */}
              <div>
                <label className="block mb-3 text-sm opacity-60">Category</label>
                <div className="flex gap-2 flex-wrap">
                  {categories.map((category) => (
                    <CategoryChip
                      key={category.id}
                      category={category}
                      isActive={selectedCategory === category.id}
                      onClick={() => setSelectedCategory(category.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Voice & Receipt Upload */}
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onVoiceClick}
                  className="p-4 rounded-xl glass flex flex-col items-center gap-2"
                >
                  <Mic className="w-5 h-5" />
                  <span className="text-xs">Voice</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 rounded-xl glass flex flex-col items-center gap-2
                            border-2 border-dashed border-muted-foreground/20
                            hover:border-[#7F5AF0] transition-colors"
                >
                  <Upload className="w-5 h-5" />
                  <span className="text-xs">Receipt</span>
                </motion.button>
              </div>

              {/* Save Button */}
              <Button
                onClick={handleSave}
                disabled={!amount || isSaving}
                className="w-full h-12 rounded-full text-base"
                style={{
                  background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                }}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Expense'
                )}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
