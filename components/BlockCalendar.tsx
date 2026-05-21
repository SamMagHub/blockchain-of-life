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

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white transition"
        >
          ← Previous
        </button>
        <h2 className="text-2xl font-bold text-white">{monthName}</h2>
        <button
          onClick={nextMonth}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white transition"
        >
          Next →
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-gray-400 font-bold text-sm">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((block, index) => (
          <div key={index} className="aspect-square">
            {block ? (
              <BlockDisplay
                block={block}
                onClick={() => onBlockClick?.(block)}
                size="small"
              />
            ) : (
              <div className="w-full h-full bg-gray-700 rounded-lg opacity-30" />
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-600 rounded" />
          <span className="text-gray-300">Full Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded" />
          <span className="text-gray-300">Partial Block</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded" />
          <span className="text-gray-300">Empty Block</span>
        </div>
      </div>
    </div>
  );
}
