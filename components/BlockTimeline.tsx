'use client';

import { Block, BlockTemplate } from '@/lib/storage';
import { useRef } from 'react';

interface BlockTimelineProps {
  blocks: Block[];
  template?: BlockTemplate;
  onBlockClick?: (block: Block) => void;
}

export default function BlockTimeline({
  blocks,
  template,
  onBlockClick
}: BlockTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (blocks.length === 0) {
    return (
      <div className="text-center py-16 card">
        <div className="text-4xl mb-4">⛓️</div>
        <p className="text-slate-400">No blocks yet. Start your chain!</p>
      </div>
    );
  }

  // Sort blocks by date, oldest first (so newest is on the right)
  const sorted = [...blocks].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const getBlockGradient = (state: 'full' | 'partial' | 'empty') => {
    switch (state) {
      case 'full':
        return 'from-orange-600 to-orange-500';
      case 'partial':
        return 'from-amber-700 to-amber-600';
      case 'empty':
        return 'from-slate-700 to-slate-600';
    }
  };

  const getBlockGlow = (state: 'full' | 'partial' | 'empty') => {
    switch (state) {
      case 'full':
        return 'hover:shadow-orange-500/50';
      case 'partial':
        return 'hover:shadow-amber-600/50';
      case 'empty':
        return 'hover:shadow-slate-600/30';
    }
  };

  return (
    <div className="mb-8">
      {/* Scroll Container */}
      <div 
        ref={scrollRef}
        className="overflow-x-auto pb-4 -mx-4 px-4 scroll-smooth"
        style={{
          scrollBehavior: 'smooth'
        }}
      >
        <div className="flex gap-4 min-w-min">
          {sorted.map((block) => {
            const date = new Date(block.date);
            const dayOfMonth = date.getDate();
            const monthShort = date.toLocaleDateString('en-US', { month: 'short' });
            const isToday = new Date().toDateString() === date.toDateString();

            return (
              <div
                key={block.id}
                onClick={() => onBlockClick?.(block)}
                className="flex-shrink-0"
              >
                {/* Block Card - Tall vertical rectangle */}
                <div
                  className={`
                    w-28 h-80 rounded-lg border-2 border-slate-700
                    bg-slate-900/50 flex flex-col
                    cursor-pointer transition-all duration-300
                    transform hover:scale-105 active:scale-95
                    shadow-lg ${getBlockGlow(block.state)} hover:shadow-xl
                    relative overflow-hidden group
                  `}
                >
                  {/* TOP SECTION: Colored fill based on percentage */}
                  <div
                    className={`
                      w-full bg-gradient-to-b ${getBlockGradient(block.state)}
                      transition-all duration-300
                      flex items-end justify-center pb-2
                      relative
                    `}
                    style={{
                      height: `${block.fill_percentage}%`,
                      minHeight: block.fill_percentage > 0 ? '8px' : '0px'
                    }}
                  >
                    {/* Hash pattern in fill area */}
                    <div className="absolute inset-0 opacity-10 text-white text-xs font-bold pointer-events-none overflow-hidden">
                      {block.hash.substring(0, 12)}
                    </div>
                    
                    {/* Show percentage only if significant */}
                    {block.fill_percentage >= 15 && (
                      <div className="relative z-10 text-white font-bold text-xs drop-shadow-lg">
                        {block.fill_percentage}%
                      </div>
                    )}
                  </div>

                  {/* BOTTOM SECTION: Block info */}
                  <div className="flex-1 flex flex-col justify-between p-3 relative z-10">
                    {/* Date */}
                    <div className="text-center">
                      <div className="text-2xl font-black text-orange-500">
                        {dayOfMonth}
                      </div>
                      <div className="text-xs font-bold text-slate-400">
                        {monthShort}
                      </div>
                      {isToday && (
                        <div className="text-xs font-bold text-orange-400 mt-0.5">
                          TODAY
                        </div>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="space-y-1 text-xs">
                      <div className="text-slate-400">
                        <span className="font-bold text-white">{block.completed_goals.length}</span>
                        <span className="text-slate-500">/</span>
                        <span>{template?.goals.length || 0}</span>
                        <span className="text-slate-600"> goals</span>
                      </div>
                      <div className="text-slate-400">
                        <span className="font-bold text-white">{block.occurred_deterrents.length}</span>
                        <span className="text-slate-500">/</span>
                        <span>{template?.deterrents.length || 0}</span>
                        <span className="text-slate-600"> deter</span>
                      </div>
                    </div>

                    {/* State Badge */}
                    <div className="text-center">
                      <div className={`
                        text-xs font-bold px-2 py-1 rounded
                        ${block.state === 'full' ? 'bg-orange-600/30 text-orange-400' :
                          block.state === 'partial' ? 'bg-amber-700/30 text-amber-400' :
                          'bg-slate-700/30 text-slate-400'}
                      `}>
                        {block.state === 'full' && '✓ FULL'}
                        {block.state === 'partial' && '◐ PART'}
                        {block.state === 'empty' && '✗ EMPTY'}
                      </div>
                    </div>
                  </div>

                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                      boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.1)'
                    }}
                  />
                </div>

                {/* Date label below card */}
                <div className="text-center text-xs text-slate-500 mt-2 font-mono">
                  {date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 text-xs border-t border-slate-700 pt-4 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-6 bg-gradient-to-b from-orange-600 to-orange-500 rounded" />
          <span className="text-slate-300">Full Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-6 bg-gradient-to-b from-amber-700 to-amber-600 rounded" />
          <span className="text-slate-300">Partial Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-6 bg-gradient-to-b from-slate-700 to-slate-600 rounded" />
          <span className="text-slate-300">Empty Block</span>
        </div>
      </div>
    </div>
  );
}
