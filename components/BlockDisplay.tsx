'use client';

import { Block } from '@/lib/storage';

interface BlockDisplayProps {
  block: Block;
  template_name?: string;
  onClick?: () => void;
  size?: 'small' | 'medium' | 'large';
}

export default function BlockDisplay({
  block,
  template_name,
  onClick,
  size = 'medium'
}: BlockDisplayProps) {
  const sizeClasses = {
    small: 'w-20 h-20 text-xs',
    medium: 'w-32 h-32 text-sm',
    large: 'w-48 h-48 text-base'
  };

  const getBlockClass = () => {
    switch (block.state) {
      case 'full':
        return 'block-full';
      case 'partial':
        return 'block-partial';
      case 'empty':
        return 'block-empty';
    }
  };

  const date = new Date(block.date);
  const dayOfMonth = date.getDate();
  const monthShort = date.toLocaleDateString('en-US', { month: 'short' });

  return (
    <div
      onClick={onClick}
      className={`block-container cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-95`}
    >
      <div
        className={`
          ${sizeClasses[size]} ${getBlockClass()}
          rounded-lg p-2 sm:p-3 md:p-4
          flex flex-col justify-between items-center
          font-mono font-bold
          border border-white/10
          relative overflow-hidden
        `}
      >
        {/* Hash-like background pattern */}
        <div className="absolute inset-0 opacity-10 text-white text-xs overflow-hidden">
          <div className="blur-sm">{block.hash.substring(0, 8)}</div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <div className="text-2xl sm:text-3xl md:text-5xl font-black leading-none">
            {dayOfMonth}
          </div>
          <div className="text-xs sm:text-sm opacity-80 mt-1">
            {monthShort}
          </div>
        </div>

        {/* Fill percentage */}
        <div className="relative z-10 text-center">
          <div className="text-lg sm:text-xl md:text-3xl font-black">
            {block.fill_percentage}%
          </div>
        </div>

        {/* State indicator */}
        <div className="relative z-10 text-xs opacity-90">
          {block.state === 'full' && '✓ FULL'}
          {block.state === 'partial' && '◐ PARTIAL'}
          {block.state === 'empty' && '✗ EMPTY'}
        </div>
      </div>
    </div>
  );
}
