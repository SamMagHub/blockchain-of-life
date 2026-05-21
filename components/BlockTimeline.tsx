'use client';

import { Block, BlockTemplate } from '@/lib/storage';
import BlockDisplay from './BlockDisplay';
import { getBlockLabel } from '@/lib/block-logic';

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
  if (blocks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No blocks yet. Start reflecting on your days!</p>
      </div>
    );
  }

  // Sort blocks by date, newest first
  const sorted = [...blocks].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-4">
      {sorted.map((block) => (
        <div
          key={block.id}
          onClick={() => onBlockClick?.(block)}
          className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors cursor-pointer border border-gray-700"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-lg font-bold text-white">
                  {new Date(block.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
                <span className={`
                  px-3 py-1 rounded-full text-sm font-bold
                  ${block.state === 'full' ? 'bg-green-600 text-white' : ''}
                  ${block.state === 'partial' ? 'bg-yellow-500 text-black' : ''}
                  ${block.state === 'empty' ? 'bg-red-600 text-white' : ''}
                `}>
                  {getBlockLabel(block.state)}
                </span>
              </div>
              
              <div className="text-gray-300 text-sm mb-3">
                {template?.name && <p>Template: {template.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Completed Goals</p>
                  <p className="text-white font-bold">{block.completed_goals.length}/{template?.goals.length || 0}</p>
                </div>
                <div>
                  <p className="text-gray-400">Deterrents Occurred</p>
                  <p className="text-white font-bold">{block.occurred_deterrents.length}/{template?.deterrents.length || 0}</p>
                </div>
              </div>
            </div>

            <div className="ml-4">
              <div className="text-4xl font-bold text-white">
                {block.fill_percentage}%
              </div>
              <div className="h-2 bg-gray-700 rounded-full mt-2 w-16">
                <div
                  className={`h-2 rounded-full transition-all ${
                    block.state === 'full' ? 'bg-green-500' :
                    block.state === 'partial' ? 'bg-yellow-400' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${block.fill_percentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
