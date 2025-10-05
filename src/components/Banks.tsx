import { motion } from 'motion/react';
import { BankCarousel } from './BankCarousel';
import { CreditCard, TrendingDown, DollarSign } from 'lucide-react';

export function Banks() {
  return (
    <div className="space-y-6 pb-8">
      {/* Bank Carousel */}
      <BankCarousel />

      {/* Account Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Total Balance */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3 opacity-60">
            <DollarSign className="w-4 h-4" />
            <p className="text-sm">Total Balance</p>
          </div>
          <p className="text-2xl font-mono">₹1,24,560</p>
          <p className="text-xs text-[#2CB67D] mt-2">+5.2% this month</p>
        </div>

        {/* Monthly Spending */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3 opacity-60">
            <CreditCard className="w-4 h-4" />
            <p className="text-sm">This Month</p>
          </div>
          <p className="text-2xl font-mono">₹12,430</p>
          <p className="text-xs opacity-60 mt-2">From connected accounts</p>
        </div>

        {/* Savings */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3 opacity-60">
            <TrendingDown className="w-4 h-4" />
            <p className="text-sm">Saved vs Last Month</p>
          </div>
          <p className="text-2xl font-mono">₹3,240</p>
          <p className="text-xs text-[#2CB67D] mt-2">12% reduction</p>
        </div>
      </motion.div>

      {/* Recent Transactions from Banks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="mb-4">Recent Bank Transactions</h3>
        <div className="space-y-3">
          {[
            { id: 1, desc: 'Salary Credit', amount: 85000, type: 'credit', bank: 'HDFC' },
            { id: 2, desc: 'Rent Payment', amount: -35000, type: 'debit', bank: 'HDFC' },
            { id: 3, desc: 'Amazon', amount: -1899, type: 'debit', bank: 'ICICI' },
            { id: 4, desc: 'Interest Credit', amount: 245, type: 'credit', bank: 'ICICI' },
          ].map((txn, index) => (
            <motion.div
              key={txn.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              <div>
                <p className="text-sm mb-1">{txn.desc}</p>
                <p className="text-xs opacity-60">{txn.bank} Bank</p>
              </div>
              <p
                className={`font-mono ${
                  txn.type === 'credit' ? 'text-[#2CB67D]' : ''
                }`}
              >
                {txn.type === 'credit' ? '+' : ''}₹{Math.abs(txn.amount).toLocaleString('en-IN')}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
