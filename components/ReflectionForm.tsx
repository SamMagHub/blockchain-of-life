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
    <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 max-w-2xl">
      <h2 className="text-2xl font-bold text-white mb-2">Daily Reflection</h2>
      <p className="text-gray-400 mb-6">Template: {template.name}</p>
      
      <div className="mb-4 pb-4 border-b border-gray-700">
        <p className="text-lg text-gray-300">
          Reflecting on: <span className="font-bold text-white">{dateLabel}</span>
        </p>
      </div>

      {/* Goals Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-green-400 mb-4">
          ✓ Did you complete these goals?
        </h3>
        <div className="space-y-3">
          {template.goals.map((goal) => (
            <label key={goal.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={completedGoals.has(goal.id)}
                onChange={() => handleGoalToggle(goal.id)}
                className="w-5 h-5 rounded bg-gray-700 border border-gray-600 cursor-pointer"
              />
              <div className="flex-1">
                <p className="text-white">{goal.name}</p>
                <p className="text-sm text-gray-400">Weight: {goal.weight}%</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Deterrents Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-red-400 mb-4">
          ✗ Did any of these happen?
        </h3>
        <div className="space-y-3">
          {template.deterrents.map((deterrent) => (
            <label key={deterrent.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={occurredDeterrents.has(deterrent.id)}
                onChange={() => handleDeterrentToggle(deterrent.id)}
                className="w-5 h-5 rounded bg-gray-700 border border-gray-600 cursor-pointer"
              />
              <div className="flex-1">
                <p className="text-white">{deterrent.name}</p>
                <p className="text-sm text-gray-400">Weight: {deterrent.weight}%</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-6 border-t border-gray-700">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded transition"
        >
          Create Block
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
