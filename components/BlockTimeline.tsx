'use client';

import { Block, BlockTemplate } from '@/lib/storage';
import BlockDisplay from './BlockDisplay';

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
      <div className="text-center py-16 card">
        <div className="text-4xl mb-4">⛓️</div>
        <p className="text-slate-400">No blocks yet. Start your chain!</p>
      </div>
    );
  }

  // Sort blocks by date, newest first
  const sorted = [...blocks].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-3">
      {sorted.map((block, index) => {
        const date = new Date(block.date);
        const isToday = new Date().toDateString() === date.toDateString();
        
        return (
          <div
            key={block.id}
            onClick={() => onBlockClick?.(block)}
            className="card p-4 hover:bg-slate-900 transition-all cursor-pointer border-slate-700 group"
          >
            <div className="flex items-center gap-4">
              {/* Block Visual */}
              <div className="flex-shrink-0">
                <BlockDisplay block={block} size="small" />
              </div>

              {/* Block Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="text-lg font-bold text-orange-500">
                    {date.toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </h3>
                  {isToday && (
                    <span className="text-xs bg-orange-600/20 border border-orange-600/50 px-2 py-1 rounded text-orange-400">
                      TODAY
                    </span>
                  )}
                  <span className={`text-xs font-bold px-3 py-1 rounded-full font-mono ${
                    block.state === 'full' ? 'bg-orange-600/30 text-orange-400 border border-orange-600/50' :
                    block.state === 'partial' ? 'bg-amber-700/30 text-amber-400 border border-amber-700/50' :
                    'bg-slate-700/30 text-slate-400 border border-slate-700/50'
                  }`}>
                    {block.state.toUpperCase()}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400 text-xs">FILL</p>
                    <p className="text-white font-bold text-lg">{block.fill_percentage}%</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">GOALS</p>
                    <p className="text-white font-bold text-lg">{block.completed_goals.length}/{template?.goals.length || 0}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">DETERRENTS</p>
                    <p className="text-white font-bold text-lg">{block.occurred_deterrents.length}/{template?.deterrents.length || 0}</p>
                  </div>
                </div>
              </div>

              {/* Fill Bar */}
              <div className="hidden md:flex flex-col items-center gap-2">
                <div className="h-16 w-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className={`w-full rounded-full transition-all ${
                      block.state === 'full' ? 'bg-orange-500' :
                      block.state === 'partial' ? 'bg-amber-600' :
                      'bg-slate-600'
                    }`}
                    style={{ height: `${block.fill_percentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
