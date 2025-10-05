import { motion } from 'motion/react';

interface CategoryChipProps {
  category: {
    id: string;
    name: string;
    emoji: string;
    color: string;
  };
  isActive?: boolean;
  onClick?: () => void;
}

export function CategoryChip({ category, isActive, onClick }: CategoryChipProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-full glass whitespace-nowrap
        transition-all duration-300
        ${isActive ? 'ring-2 ring-[#7F5AF0]' : ''}
      `}
      style={{
        boxShadow: isActive ? `0 0 20px ${category.color}40` : 'none',
      }}
    >
      <span className="text-base">{category.emoji}</span>
      <span className="text-xs">{category.name}</span>
    </motion.button>
  );
}
