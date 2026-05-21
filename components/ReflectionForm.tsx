'use client';

import { BlockTemplate, Goal, Deterrent, Block, createBlock } from '@/lib/storage';
import { useState } from 'react';

interface ReflectionFormProps {
  template: BlockTemplate;
  user_id: string;
  date: string;
  existing_block?: Block | null;
  onSubmit: (block: Block) => void;
  onCancel: () => void;
}

export default function ReflectionForm({
  template,
  user_id,
  date,
  existing_block,
  onSubmit,
  onCancel
}: ReflectionFormProps) {
  const [completedGoals, setCompletedGoals] = useState<Set<string>>(
    new Set(existing_block?.completed_goals || [])
  );
  const [occurredDeterrents, setOccurredDeterrents] = useState<Set<string>>(
    new Set(existing_block?.occurred_deterrents || [])
  );

  const handleGoalToggle = (goalId: string) => {
    const newSet = new Set(completedGoals);
    if (newSet.has(goalId)) {
      newSet.delete(goalId);
    } else {
      newSet.add(goalId);
    }
    setCompletedGoals(newSet);
  };

  const handleDeterrentToggle = (deterrentId: string) => {
    const newSet = new Set(occurredDeterrents);
    if (newSet.has(deterrentId)) {
      newSet.delete(deterrentId);
    } else {
      newSet.add(deterrentId);
    }
    setOccurredDeterrents(newSet);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const block = createBlock(
      user_id,
      template.id,
      date,
      Array.from(completedGoals),
      Array.from(occurredDeterrents)
    );

    onSubmit(block);
  };

  const dateObj = new Date(date + 'T00:00:00Z');
  const dateLabel = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <form onSubmit={handleSubmit} className="card p-8 rounded-lg border-orange-600/20">
      <h2 className="text-3xl font-black text-orange-500 mb-2">Reflect</h2>
      <p className="text-slate-400 mb-6 text-sm">{template.name}</p>
      
      <div className="mb-6 pb-6 border-b border-slate-700">
        <p className="text-slate-300 text-sm">
          Reflecting on <span className="font-bold text-white">{dateLabel}</span>
        </p>
      </div>

      {/* Goals Section */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-orange-500 mb-4 uppercase tracking-wider">
          ✓ Goals
        </h3>
        <div className="space-y-3">
          {template.goals.map((goal) => (
            <label key={goal.id} className="flex items-start gap-3 cursor-pointer group p-3 rounded hover:bg-slate-900/50 transition">
              <input
                type="checkbox"
                checked={completedGoals.has(goal.id)}
                onChange={() => handleGoalToggle(goal.id)}
                className="w-5 h-5 mt-0.5 rounded accent-orange-500 cursor-pointer"
              />
              <div className="flex-1">
                <p className="text-white font-bold text-sm">{goal.name}</p>
                <p className="text-slate-400 text-xs">Weight: {goal.weight}%</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Deterrents Section */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-red-500 mb-4 uppercase tracking-wider">
          ✗ Deterrents
        </h3>
        <div className="space-y-3">
          {template.deterrents.map((deterrent) => (
            <label key={deterrent.id} className="flex items-start gap-3 cursor-pointer group p-3 rounded hover:bg-slate-900/50 transition">
              <input
                type="checkbox"
                checked={occurredDeterrents.has(deterrent.id)}
                onChange={() => handleDeterrentToggle(deterrent.id)}
                className="w-5 h-5 mt-0.5 rounded accent-red-500 cursor-pointer"
              />
              <div className="flex-1">
                <p className="text-white font-bold text-sm">{deterrent.name}</p>
                <p className="text-slate-400 text-xs">Weight: {deterrent.weight}%</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-6 border-t border-slate-700">
        <button
          type="submit"
          className="flex-1 btn-orange py-3 rounded-lg transition font-bold"
        >
          Create Block
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 btn-ghost py-3 rounded-lg transition font-bold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
