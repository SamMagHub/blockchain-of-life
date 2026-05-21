'use client';

import { Block } from '@/lib/storage';
import { getBlockColor, getBlockLabel } from '@/lib/block-logic';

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
  const color = getBlockColor(block.state);
  const label = getBlockLabel(block.state);

  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-20 h-20',
    large: 'w-32 h-32'
  };

  const textSizes = {
    small: 'text-xs',
    medium: 'text-sm',
    large: 'text-base'
  };

  return (
    <div
      onClick={onClick}
      className={`
        ${sizeClasses[size]} ${color}
        rounded-lg p-2 cursor-pointer transition-all
        hover:shadow-lg hover:scale-105
        flex flex-col justify-center items-center
        text-white font-bold
        border border-gray-300 border-opacity-50
      `}
    >
      <div className={`${textSizes[size]} font-bold`}>
        {block.fill_percentage}%
      </div>
      <div className={`${textSizes[size]} opacity-90`}>
        {new Date(block.date).getDate()}
      </div>
    </div>
  );
}
