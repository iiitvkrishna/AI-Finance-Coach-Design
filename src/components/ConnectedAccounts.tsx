import { motion } from 'motion/react';
import { ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { banks } from '../lib/mock-data';

const springConfig = { stiffness: 280, damping: 22 };

export function ConnectedAccounts() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const connectedBanks = banks.filter(bank => bank.status === 'connected');
  
  // Mock balances for each connected bank
  const bankBalances: Record<number, number> = {
    1: 45320,
    2: 78240,
  };

  // Add more mock banks if needed to show carousel better
  const extendedBanks = [
    ...connectedBanks,
    { id: 3, name: 'Axis Bank', logo: '🏦', lastFour: '8976', color: '#8B0000', status: 'connected' as const },
    { id: 4, name: 'ICICI Bank', logo: '🏢', lastFour: '5432', color: '#FF6B35', status: 'connected' as const },
  ];

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('bank-carousel');
    if (container) {
      const scrollAmount = 140; // Card width + gap
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);
      
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="glass-60 rounded-xl p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2CB67D]" />
          <p className="text-xs opacity-60">Connected Accounts</p>
        </div>
        
        {/* Navigation Arrows */}
        <div className="flex gap-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('left')}
            className="w-5 h-5 rounded-md glass flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
            disabled={scrollPosition === 0}
          >
            <ChevronLeft className="w-3 h-3" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('right')}
            className="w-5 h-5 rounded-md glass flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-3 h-3" />
          </motion.button>
        </div>
      </div>

      {/* Bank Carousel - 160×96 cards */}
      <div 
        id="bank-carousel"
        className="flex gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {extendedBanks.map((bank, index) => (
          <motion.div
            key={bank.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: index * 0.05, 
              duration: 0.3,
              type: 'spring',
              ...springConfig
            }}
            whileHover={{ 
              scale: 1.05,
              y: -4,
            }}
            className="flex-shrink-0 w-[160px] h-[96px] snap-start glass-60 rounded-xl p-3 relative cursor-pointer
                       transition-shadow hover:shadow-lg"
          >
            {/* Bank Logo */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-2 text-lg"
              style={{ backgroundColor: `${bank.color}20` }}
            >
              {bank.logo}
            </div>

            {/* Last 4 Digits */}
            <p className="text-[10px] font-mono opacity-60 mb-1">
              •••• {bank.lastFour}
            </p>

            {/* Balance */}
            <p className="text-xs font-mono">
              ₹{(bankBalances[bank.id] || 0).toLocaleString('en-IN')}
            </p>

            {/* Connected Indicator - Green pulse dot */}
            <motion.div
              className="absolute top-2 right-2 w-2 h-2 bg-[#2CB67D] rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
