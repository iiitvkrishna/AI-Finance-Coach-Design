# AI Finance Coach 💰

A modern, AI-powered finance coaching mobile app with glassmorphism design, neon accents, and smooth micro-animations. Built with React, Tailwind CSS v4, and Motion (Framer Motion).

## ✨ Features

### 📊 Dashboard
- **Circular Spendometer** - Real-time budget tracking with animated progress ring
- **Category Chips** - Quick expense categorization with emoji icons
- **Quick Actions** - Fast access to Add Expense, Insights, Goals, and Tips
- **AI-Powered Insights** - Smart spending analysis

### 🤖 AI Insights
- **Trend Charts** - 7-day spending visualization using Recharts
- **Heat Map** - 35-day spending pattern calendar
- **Smart Recommendations** - AI-generated saving tips
- **Category Breakdown** - Detailed expense analysis by category

### 🎯 Goals & Achievements
- **Savings Goals** - Track multiple financial goals with progress rings
- **Achievement Badges** - Gamified 4×3 grid with 12 unlockable achievements
- **Progress Tracking** - Visual indicators for goal completion
- **Holographic Badges** - Animated gradient effects for earned achievements

### 💳 Bank Integration
- **Connected Accounts** - Plaid-style bank connection carousel
- **Connection States** - Disconnected, Connecting (shimmer), Connected (pulse)
- **Security Indicators** - 256-bit TLS + Plaid API badge
- **Account Summary** - Total balance, monthly spending, savings tracking

### 🎤 Voice Input
- **Live Waveform** - Animated voice visualization with 5 gradient bars
- **Real-time Transcription** - Progressive text display
- **AI Category Detection** - 90% confidence score display
- **Re-record Option** - Easy retry functionality

### 🏆 Achievements System
- **Unlock Celebrations** - 3D trophy with sparkle particles
- **Social Sharing** - Twitter integration for achievements
- **Badge Collection** - 12 unique achievements to earn
- **Savings Tracking** - See how much you've saved per achievement

### 📈 Transaction History
- **Advanced Filtering** - Search, filter by category and date range
- **AI Comparison** - Shows if expense is above/below average
- **Smart Sorting** - Sort by date, amount, or category
- **Quick Actions** - View, edit, or delete transactions

### 📱 Right Rail (Desktop Only)
**Visible on screens 1280px+ (xl breakpoint)**

#### 💳 Connected Accounts Card
- Mini bank carousel showing connected accounts
- Real-time balance display
- Pulsing green status indicators
- Hover effects with scale and shadow

#### 🔥 Streak Thermometer
- 7-day no-overspend streak tracker
- Vertical thermometer with gradient fill (green → yellow → red)
- Flame icons for daily progress
- Sparkle effects on hover
- Perfect week celebration message

#### ✨ AI Tip Pill
- Auto-rotating financial tips (every 5 seconds)
- 6 smart saving recommendations
- Smooth fade transitions
- Shimmer animation effect
- Goal-oriented suggestions

## 🎨 Design System

### Color Palette
```css
Primary Gradient: linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)
Success: #2CB67D
Warning: #FFCC46
Danger: #EF4565
Info: #5FB3F9
```

### Typography
- **Default**: Inter font family
- **Numbers**: JetBrains Mono for currency and metrics
- **Headings**: Medium weight (500)
- **Body**: Normal weight (400)

### Glassmorphism
```css
Light: rgba(0, 0, 0, 0.04) + 10px blur
Dark: rgba(255, 255, 255, 0.05) + 10px blur
Border: 1px solid with opacity
Shadow: Soft elevation shadows
```

### Animations
- **Spring Physics**: `{ stiffness: 280, damping: 22 }`
- **Number Counters**: Tick animation on value change
- **Progress Rings**: Smooth stroke-dashoffset transitions
- **Micro-interactions**: Hover, tap, and focus states
- **Page Transitions**: Fade + slide with Motion

## 📐 Layout Architecture

### Desktop (1440px+)
```
┌─────────────┬───────────────────────┬───────────────┐
│   Sidebar   │    Main Content       │  Right Rail   │
│   (240px)   │    (flex-1)           │  (240-280px)  │
│             │                       │               │
│  • Dashboard│  • Spendometer        │  • Accounts   │
│  • Insights │  • Categories         │  • Streak     │
│  • Goals    │  • Charts             │  • AI Tips    │
│  • History  │  • Transactions       │               │
│  • Banks    │                       │               │
│  • Settings │                       │               │
└─────────────┴───────────────────────┴───────────────┘
```

### Mobile (375px)
```
┌─────────────────────────────────────┐
│           Top Navbar                │
├─────────────────────────────────────┤
│                                     │
│        Main Content                 │
│     (Full width scrollable)         │
│                                     │
├─────────────────────────────────────┤
│       Bottom Navigation             │
└─────────────────────────────────────┘
```

## 🚀 Component Structure

```
/components
├── Dashboard.tsx          # Main dashboard with spendometer
├── Spendometer.tsx       # Circular budget tracker
├── CategoryChip.tsx      # Expense category buttons
├── AddExpense.tsx        # Add expense modal
├── VoiceInput.tsx        # Voice-powered expense entry
├── Insights.tsx          # AI insights with charts
├── Goals.tsx             # Savings goals tracking
├── AchievementBadges.tsx # Badge grid component
├── AchievementUnlock.tsx # Unlock celebration modal
├── History.tsx           # Transaction history
├── Banks.tsx             # Bank connection page
├── BankCarousel.tsx      # Bank cards carousel
├── RightRail.tsx         # Desktop right sidebar
├── ConnectedAccounts.tsx # Mini bank overview
├── StreakThermometer.tsx # Gamified streak tracker
├── AITipPill.tsx         # Auto-cycling tips
├── Sidebar.tsx           # Desktop navigation
├── BottomNav.tsx         # Mobile navigation
└── Navbar.tsx            # Top navigation bar
```

## 🎯 Key Features

### Gamification
- **Streak Tracking**: Visual thermometer for no-overspend days
- **Achievement System**: 12 unlockable badges with rewards
- **Progress Indicators**: Animated rings and bars
- **Celebration Modals**: Trophy animations with particles

### AI Integration
- **Smart Categorization**: Auto-detect expense categories
- **Spending Insights**: AI-powered recommendations
- **Trend Analysis**: Pattern recognition in spending
- **Contextual Tips**: Personalized saving suggestions

### Responsive Design
- **Mobile-First**: Optimized for 375×812 (iPhone)
- **Desktop Enhanced**: Additional features at 1440×900
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Adaptive Layouts**: Bottom nav → Sidebar + Right Rail

## 🎬 Animations & Interactions

### Motion Tokens
```typescript
spring = { type: "spring", stiffness: 280, damping: 22 }
fadeIn = { opacity: [0,1], y: [8,0], duration: 400ms }
slideInFromRight = { x: [24,0], opacity: [0,1], spring }
```

### Micro-Interactions
- Number counter tick animations
- Progress ring spring physics
- Hover scale and shadow effects
- Tap feedback with scale reduction
- Sparkle particle effects
- Shimmer loading states

### Page Transitions
- Fade in/out with vertical slide
- 200ms duration for quick feedback
- AnimatePresence for exit animations
- Staggered child animations

## 🌓 Theme Support

### Dark Mode (Default)
- Background: `#0D0D10`
- Card: `#16161A`
- Primary: `#7F5AF0`

### Light Mode
- Background: `#FFFFFF`
- Card: `#F5F7FA`
- Adjusted contrast for readability

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops (Right Rail appears) */
2xl: 1536px /* Large Desktops */
```

## 🎨 Glassmorphism Effects

All cards use:
- Semi-transparent backgrounds
- 10px backdrop blur
- Subtle border with opacity
- Soft elevation shadows
- Smooth hover transitions

## 🔒 Security Features

- Plaid API integration indicators
- 256-bit TLS encryption badges
- Masked account numbers (•••• 4532)
- Secure connection status indicators

## 📊 Data Visualization

- **Recharts**: Line charts for spending trends
- **Heat Maps**: 35-day spending calendar
- **Progress Rings**: Circular SVG animations
- **Thermometers**: Vertical gradient fills
- **Badges**: Holographic grid displays

## 🎮 Gamification Elements

### Achievements
1. 🔥 Week Warrior - 7 days tracking
2. 💰 Saver Pro - ₹1000+ saved
3. 👑 Budget Boss - 3 month streak
4. ⚡ Streak Master - 10-day streak
5. ☕ Coffee Cutter - Skip 5 coffees
6. 🛍️ Smart Shopper - Find 10 deals
7. 🧾 Bill Ninja - On-time payments
8. 🎯 Goal Getter - First goal complete
9. 📊 Expense Expert - 100 expenses
10. 🍱 Meal Prep - 20 home meals
11. 🚴 Transport Saver - Bike 15 times
12. ♻️ Zero Waste - 30-day no impulse

### Streak System
- Daily flame icons
- Thermometer visualization
- Perfect week celebrations
- Motivation to maintain habits

## 🔄 State Management

- React hooks (useState, useEffect)
- Component-level state
- Modal visibility control
- Theme persistence
- View navigation

## 🎉 Special Features

### First-Load Experience
- Welcome achievement unlock after 3 seconds
- "Coffee Cutter" achievement celebration
- 3D trophy rotation animation
- Sparkle particle effects

### Auto-Cycling Tips
- 6 smart saving recommendations
- 5-second rotation interval
- Smooth fade transitions
- Goal-oriented messaging

### Voice Recognition
- Simulated real-time transcription
- Progressive text building
- Category confidence scores
- Re-record functionality

## 📦 Tech Stack

- **React** - UI framework
- **Tailwind CSS v4** - Styling
- **Motion (Framer Motion)** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **TypeScript** - Type safety

## 🎨 Color Variables

```css
--primary-gradient: linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)
--success: #2CB67D
--warning: #FFCC46
--danger: #EF4565
--info: #5FB3F9
```

---

Built with ❤️ using Figma Make
