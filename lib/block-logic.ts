/**
 * Block Logic - Calculate block state and fill percentage
 */

export interface Goal {
  id: string;
  name: string;
  weight: number;
}

export interface Deterrent {
  id: string;
  name: string;
  weight: number;
}

export interface BlockData {
  completed_goals: string[];
  occurred_deterrents: string[];
  goals: Goal[];
  deterrents: Deterrent[];
}

export interface BlockState {
  fill_percentage: number;
  is_full: boolean;
  state: 'full' | 'partial' | 'empty';
}

/**
 * Calculate block fullness
 * 
 * Rules:
 * - FULL: All goals completed AND no deterrents occurred
 * - EMPTY: No goals completed OR all deterrents occurred
 * - PARTIAL: Everything else
 */
export function calculateBlockState(data: BlockData): BlockState {
  const totalGoalWeight = data.goals.reduce((sum, g) => sum + g.weight, 0) || 1;
  const totalDeterrentWeight = data.deterrents.reduce((sum, d) => sum + d.weight, 0) || 1;

  // Calculate goal completion percentage
  const completedGoalWeight = data.completed_goals.reduce((sum, goalId) => {
    const goal = data.goals.find(g => g.id === goalId);
    return sum + (goal?.weight || 0);
  }, 0);
  const goal_fill = (completedGoalWeight / totalGoalWeight) * 100;

  // Calculate deterrent penalty
  const occurredDeterrentWeight = data.occurred_deterrents.reduce((sum, deterId) => {
    const deterrent = data.deterrents.find(d => d.id === deterId);
    return sum + (deterrent?.weight || 0);
  }, 0);
  const deterrent_penalty = (occurredDeterrentWeight / totalDeterrentWeight) * 100;

  // Net fill percentage (can't go below 0)
  const fill_percentage = Math.max(0, goal_fill - deterrent_penalty);

  // Determine state
  let is_full = false;
  let state: 'full' | 'partial' | 'empty';

  if (goal_fill === 100 && deterrent_penalty === 0) {
    is_full = true;
    state = 'full';
  } else if (goal_fill === 0 || deterrent_penalty === 100) {
    state = 'empty';
  } else {
    state = 'partial';
  }

  return {
    fill_percentage: Math.round(fill_percentage),
    is_full,
    state
  };
}

/**
 * Generate SHA256 hash of block data for blockchain integrity
 * (Note: In production, use a proper crypto library)
 */
export function hashBlockData(data: any): string {
  const json = JSON.stringify(data);
  // Simple hash - in production, use crypto-js or built-in Web Crypto API
  let hash = 0;
  for (let i = 0; i < json.length; i++) {
    const char = json.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(64, '0');
}

/**
 * Format block state for display
 */
export function getBlockColor(state: 'full' | 'partial' | 'empty'): string {
  switch (state) {
    case 'full':
      return 'bg-green-600';
    case 'partial':
      return 'bg-yellow-500';
    case 'empty':
      return 'bg-red-600';
  }
}

export function getBlockLabel(state: 'full' | 'partial' | 'empty'): string {
  switch (state) {
    case 'full':
      return 'Full Block';
    case 'partial':
      return 'Partial Block';
    case 'empty':
      return 'Empty Block';
  }
}
