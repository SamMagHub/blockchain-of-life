'use client';

import { getBlockchainStats } from '@/lib/storage';

interface DashboardProps {
  user_id: string;
}

export default function Dashboard({ user_id }: DashboardProps) {
  const stats = getBlockchainStats(user_id);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Blocks */}
      <div className="card p-6 border-orange-600/20">
        <div className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-3">
          Total Blocks
        </div>
        <div className="text-5xl font-black text-orange-500 mb-2">
          {stats.total_blocks}
        </div>
        <div className="h-1 w-12 bg-gradient-to-r from-orange-600 to-orange-500 rounded"></div>
      </div>

      {/* Full Blocks */}
      <div className="card p-6 border-orange-600/20">
        <div className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-3">
          Full Blocks
        </div>
        <div className="text-5xl font-black text-orange-500 mb-2">
          {stats.full_blocks}
        </div>
        <div className="text-slate-400 text-sm">
          {stats.full_percentage}% success rate
        </div>
      </div>

      {/* Current Streak */}
      <div className="card p-6 border-orange-600/20">
        <div className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-3">
          Current Streak
        </div>
        <div className="text-5xl font-black text-orange-500 mb-2">
          {stats.current_streak}
        </div>
        <div className="text-slate-400 text-sm">
          consecutive full blocks
        </div>
      </div>

      {/* Average Fill */}
      <div className="card p-6 border-orange-600/20">
        <div className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-3">
          Average Fill
        </div>
        <div className="text-5xl font-black text-orange-500 mb-2">
          {stats.avg_fill}%
        </div>
        <div className="text-slate-400 text-sm">
          block fill percentage
        </div>
      </div>
    </div>
  );
}
