export const categories = [
  { id: 'food', name: 'Food', emoji: '🍔', color: '#FFCC46' },
  { id: 'travel', name: 'Travel', emoji: '✈️', color: '#5FB3F9' },
  { id: 'shopping', name: 'Shopping', emoji: '🛍️', color: '#EF4565' },
  { id: 'bills', name: 'Bills', emoji: '🧾', color: '#7F5AF0' },
  { id: 'entertainment', name: 'Entertainment', emoji: '🎮', color: '#2CB67D' },
  { id: 'health', name: 'Health', emoji: '💊', color: '#FF6B9D' },
  { id: 'transport', name: 'Transport', emoji: '🚗', color: '#FFA07A' },
];

export const expenses = [
  { id: 1, name: 'Starbucks Coffee', category: 'food', amount: 340, date: new Date('2025-10-05T09:30:00'), avgComparison: 1.2 },
  { id: 2, name: 'Uber Ride', category: 'transport', amount: 280, date: new Date('2025-10-05T08:15:00'), avgComparison: 0.9 },
  { id: 3, name: 'Netflix Subscription', category: 'entertainment', amount: 649, date: new Date('2025-10-04T12:00:00'), avgComparison: 1.0 },
  { id: 4, name: 'Swiggy Order', category: 'food', amount: 520, date: new Date('2025-10-04T20:30:00'), avgComparison: 1.1 },
  { id: 5, name: 'Amazon Purchase', category: 'shopping', amount: 1899, date: new Date('2025-10-03T15:45:00'), avgComparison: 1.5 },
  { id: 6, name: 'Electricity Bill', category: 'bills', amount: 1200, date: new Date('2025-10-02T10:00:00'), avgComparison: 0.95 },
  { id: 7, name: 'Pharmacy', category: 'health', amount: 450, date: new Date('2025-10-02T18:20:00'), avgComparison: 1.0 },
  { id: 8, name: 'Movie Tickets', category: 'entertainment', amount: 800, date: new Date('2025-10-01T19:00:00'), avgComparison: 1.3 },
];

export const trendData = [
  { date: 'Sep 28', amount: 850 },
  { date: 'Sep 29', amount: 1200 },
  { date: 'Sep 30', amount: 950 },
  { date: 'Oct 1', amount: 1800 },
  { date: 'Oct 2', amount: 1650 },
  { date: 'Oct 3', amount: 1899 },
  { date: 'Oct 4', amount: 1169 },
  { date: 'Oct 5', amount: 620 },
];

export const heatmapData = Array.from({ length: 35 }, (_, i) => ({
  day: i,
  amount: Math.floor(Math.random() * 3000) + 200,
}));

export const goals = [
  { id: 1, name: 'Goa Trip', target: 10000, current: 7200, icon: '🏖️' },
  { id: 2, name: 'New Laptop', target: 60000, current: 42000, icon: '💻' },
  { id: 3, name: 'Emergency Fund', target: 50000, current: 31000, icon: '🏦' },
];

export const achievements = [
  { id: 1, name: 'Week Warrior', icon: '🔥', earned: true, savedAmount: 450, description: '7 days of budget tracking' },
  { id: 2, name: 'Saver Pro', icon: '💰', earned: true, savedAmount: 1200, description: 'Saved ₹1000+ this month' },
  { id: 3, name: 'Budget Boss', icon: '👑', earned: false, savedAmount: 0, description: 'Stay under budget 3 months' },
  { id: 4, name: 'Streak Master', icon: '⚡', earned: true, savedAmount: 800, description: '10-day saving streak' },
  { id: 5, name: 'Coffee Cutter', icon: '☕', earned: true, savedAmount: 650, description: 'Skipped 5 coffee buys' },
  { id: 6, name: 'Smart Shopper', icon: '🛍️', earned: false, savedAmount: 0, description: 'Found 10 deals' },
  { id: 7, name: 'Bill Ninja', icon: '🧾', earned: true, savedAmount: 300, description: 'Paid bills on time' },
  { id: 8, name: 'Goal Getter', icon: '🎯', earned: false, savedAmount: 0, description: 'Complete first goal' },
  { id: 9, name: 'Expense Expert', icon: '📊', earned: true, savedAmount: 550, description: 'Tracked 100 expenses' },
  { id: 10, name: 'Meal Prep', icon: '🍱', earned: false, savedAmount: 0, description: 'Cook 20 meals at home' },
  { id: 11, name: 'Transport Saver', icon: '🚴', earned: true, savedAmount: 420, description: 'Used bike 15 times' },
  { id: 12, name: 'Zero Waste', icon: '♻️', earned: false, savedAmount: 0, description: 'No impulse buys for 30 days' },
];

export const banks = [
  { id: 1, name: 'HDFC Bank', logo: '🏦', lastFour: '4532', status: 'connected' as const, color: '#004C8F' },
  { id: 2, name: 'ICICI Bank', logo: '🏛️', lastFour: '7821', status: 'connected' as const, color: '#F37021' },
  { id: 3, name: 'Axis Bank', logo: '🏢', lastFour: '3309', status: 'disconnected' as const, color: '#800000' },
  { id: 4, name: 'SBI', logo: '🏪', lastFour: '9012', status: 'disconnected' as const, color: '#1C4BA5' },
];

export const monthlyBudget = 20000;
export const currentSpend = 12430;
export const spendPercentage = Math.round((currentSpend / monthlyBudget) * 100);

// Streak and gamification data
export const currentStreak = 7;
export const longestStreak = 14;
export const streakGoal = 30;
