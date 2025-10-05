import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, CheckCircle, Loader2 } from 'lucide-react';
import { banks } from '../lib/mock-data';
import { Button } from './ui/button';

export function BankCarousel() {
  const [connectingId, setConnectingId] = useState<number | null>(null);

  const handleConnect = async (bankId: number) => {
    setConnectingId(bankId);
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setConnectingId(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h3>Connect your bank</h3>
          <Shield className="w-5 h-5 text-[#5FB3F9]" />
        </div>
      </div>

      {/* Bank Cards Carousel */}
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {banks.map((bank, index) => {
            const isConnecting = connectingId === bank.id;
            const isConnected = bank.status === 'connected';

            return (
              <motion.div
                key={bank.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-40 snap-start"
              >
                <div
                  className={`
                    glass rounded-2xl p-4 h-24 relative overflow-hidden
                    transition-all duration-300
                    ${isConnected ? 'ring-2 ring-[#2CB67D]' : 'ring-1 ring-gray-500'}
                  `}
                  style={{
                    boxShadow: isConnected ? '0 0 20px rgba(44, 182, 125, 0.3)' : 'none',
                  }}
                >
                  {/* Shimmer effect for connecting state */}
                  {isConnecting && (
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      />
                    </div>
                  )}

                  {/* Bank Logo */}
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${bank.color}20` }}
                    >
                      {bank.logo}
                    </div>
                    {isConnected && !isConnecting && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      >
                        <CheckCircle className="w-4 h-4 text-[#2CB67D]" />
                      </motion.div>
                    )}
                    {isConnecting && (
                      <Loader2 className="w-4 h-4 animate-spin text-[#5FB3F9]" />
                    )}
                  </div>

                  {/* Last 4 Digits */}
                  <p className="text-xs opacity-60 font-mono">•••• {bank.lastFour}</p>
                  <p className="text-[10px] opacity-40 mt-1">{bank.name}</p>

                  {/* Connected Status Indicator */}
                  {isConnected && !isConnecting && (
                    <motion.div
                      className="absolute top-2 right-2 w-2 h-2 bg-[#2CB67D] rounded-full"
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Security Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center justify-center gap-2 px-4 py-3 glass rounded-xl"
      >
        <Lock className="w-4 h-4 text-[#5FB3F9]" />
        <p className="text-xs opacity-60">256-bit TLS + Plaid API</p>
      </motion.div>

      {/* Connect Button */}
      <Button
        onClick={() => handleConnect(3)}
        disabled={connectingId !== null}
        className="w-full rounded-full"
        style={{
          background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
        }}
      >
        {connectingId !== null ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Connecting...
          </>
        ) : (
          'Connect New Bank'
        )}
      </Button>
    </motion.div>
  );
}
