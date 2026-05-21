'use client';

import { Block } from '@/lib/storage';
import BlockDisplay from './BlockDisplay';
import { useState } from 'react';

interface BlockCalendarProps {
  blocks: Block[];
  onBlockClick?: (block: Block) => void;
}

export default function BlockCalendar({
  blocks,
  onBlockClick
}: BlockCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Create a map of date -> block for quick lookup
  const blockMap = new Map(blocks.map(b => [b.date, b]));

  // Create calendar grid
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    days.push(blockMap.get(dateStr) || null);
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const monthName = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  // Count blocks in month
  const monthBlocks = days.filter(d => d !== null);
  const fullBlocks = monthBlocks.filter(b => b?.is_full).length;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={prevMonth}
          className="btn-ghost px-4 py-2 rounded transition text-sm"
        >
          ← Previous
        </button>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-orange-500">{monthName}</h2>
          <p className="text-xs text-slate-400 mt-1">
            {fullBlocks} / {monthBlocks.length} blocks full
          </p>
        </div>
        <button
          onClick={nextMonth}
          className="btn-ghost px-4 py-2 rounded transition text-sm"
        >
          Next →
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
          <div key={day} className="text-center text-slate-400 font-bold text-xs">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2 mb-8">
        {days.map((block, index) => (
          <div key={index} className="aspect-square">
            {block ? (
              <BlockDisplay
                block={block}
                onClick={() => onBlockClick?.(block)}
                size="small"
              />
            ) : (
              <div className="w-full h-full bg-slate-900/30 rounded-lg border border-slate-800 opacity-20" />
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-4 text-xs border-t border-slate-700 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-br from-orange-600 to-orange-500 rounded" />
          <span className="text-slate-300">Full Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-br from-amber-700 to-amber-600 rounded" />
          <span className="text-slate-300">Partial Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-br from-slate-700 to-slate-600 rounded" />
          <span className="text-slate-300">Empty Block</span>
        </div>
      </div>
    </div>
  );
}
