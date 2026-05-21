'use client';

import { getBlockchainStats } from '@/lib/storage';

interface DashboardProps {
  user_id: string;
}

export default function Dashboard({ user_id }: DashboardProps) {
  const stats = getBlockchainStats(user_id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Blocks */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="text-gray-400 text-sm uppercase font-bold mb-2">Total Blocks</div>
        <div className="text-4xl font-bold text-white">{stats.total_blocks}</div>
        <div className="text-gray-500 text-xs mt-2">blocks created</div>
      </div>

      {/* Full Blocks */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="text-gray-400 text-sm uppercase font-bold mb-2">Full Blocks</div>
        <div className="text-4xl font-bold text-green-500">{stats.full_blocks}</div>
        <div className="text-green-600 text-xs mt-2">{stats.full_percentage}% success rate</div>
      </div>

      {/* Current Streak */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="text-gray-400 text-sm uppercase font-bold mb-2">Current Streak</div>
        <div className="text-4xl font-bold text-yellow-500">{stats.current_streak}</div>
        <div className="text-yellow-600 text-xs mt-2">consecutive full blocks</div>
      </div>

      {/* Average Fill */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="text-gray-400 text-sm uppercase font-bold mb-2">Average Fill</div>
        <div className="text-4xl font-bold text-blue-500">{stats.avg_fill}%</div>
        <div className="text-blue-600 text-xs mt-2">block fill percentage</div>
      </div>
    </div>
  );
}
