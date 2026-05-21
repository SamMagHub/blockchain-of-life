'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  getCurrentUser, 
  createUser, 
  createBlockTemplate, 
  getUserTemplates
} from '@/lib/storage';
import { getNostrPublicKey as nostrGetPubkey, hasNostr as nostrHasNostr } from '@/lib/nostr';
import { User, BlockTemplate, Goal, Deterrent } from '@/lib/storage';
import Link from 'next/link';

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState<'auth' | 'template' | 'templates'>('auth');
  const [user, setUser] = useState<User | null>(null);
  const [nostrAvailable, setNostrAvailable] = useState(false);
  
  // Template form state
  const [templateName, setTemplateName] = useState('');
  const [templateDesc, setTemplateDesc] = useState('');
  const [goals, setGoals] = useState<Array<{ id: string; name: string; weight: number; order?: number }>>([
    { id: '1', name: 'Eat Healthy', weight: 33 },
    { id: '2', name: 'Workout', weight: 33 },
    { id: '3', name: 'Get 7h Sleep', weight: 34 }
  ]);
  const [deterrents, setDeterrents] = useState<Array<{ id: string; name: string; weight: number; order?: number }>>([
    { id: '1', name: 'Ate Fast Food', weight: 50 },
    { id: '2', name: 'Skipped Workout', weight: 50 }
  ]);
  const [templates, setTemplates] = useState<BlockTemplate[]>([]);

  useEffect(() => {
    const checkNostr = async () => {
      const has = await nostrHasNostr();
      setNostrAvailable(has);
    };
    checkNostr();

    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const userTemplates = getUserTemplates(currentUser.id);
      setTemplates(userTemplates);
      setStep('templates');
    }
  }, []);

  const handleNostrLogin = async () => {
    try {
      const pubkey = await nostrGetPubkey();
      const username = pubkey.substring(0, 16);
      const newUser = createUser(pubkey, username);
      setUser(newUser);
      setStep('template');
    } catch (error) {
      alert('Failed to connect with Nostr: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // Normalize weights
    const totalGoalWeight = goals.reduce((sum, g) => sum + g.weight, 0);
    const normalizedGoals = goals.map((g, index) => ({
      ...g,
      order: index,
      weight: Math.round((g.weight / totalGoalWeight) * 100)
    }));

    const totalDeterrentWeight = deterrents.reduce((sum, d) => sum + d.weight, 0);
    const normalizedDeterrents = deterrents.map((d, index) => ({
      ...d,
      order: index,
      weight: Math.round((d.weight / totalDeterrentWeight) * 100)
    }));

    const template = createBlockTemplate(
      user.id,
      templateName,
      templateDesc,
      normalizedGoals,
      normalizedDeterrents
    );

    setTemplates([...templates, template]);
    setTemplateName('');
    setTemplateDesc('');
    setGoals([{ id: '1', name: 'Eat Healthy', weight: 33 }]);
    setDeterrents([{ id: '1', name: '', weight: 50 }]);
    setStep('templates');
  };

  const addGoal = () => {
    setGoals([
      ...goals,
      { id: Math.random().toString(), name: '', weight: 25 }
    ]);
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const addDeterrent = () => {
    setDeterrents([
      ...deterrents,
      { id: Math.random().toString(), name: '', weight: 25 }
    ]);
  };

  const removeDeterrent = (id: string) => {
    setDeterrents(deterrents.filter(d => d.id !== id));
  };

  const handleGoalChange = (id: string, field: string, value: any) => {
    setGoals(goals.map(g =>
      g.id === id ? { ...g, [field]: value } : g
    ));
  };

  const handleDeterrentChange = (id: string, field: string, value: any) => {
    setDeterrents(deterrents.map(d =>
      d.id === id ? { ...d, [field]: value } : d
    ));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            ⛓️ Blockchain of Life
          </Link>
          {user && (
            <button
              onClick={() => {
                localStorage.clear();
                setUser(null);
                setStep('auth');
              }}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Auth Step */}
        {step === 'auth' && (
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 max-w-md mx-auto">
            <h2 className="text-3xl font-bold mb-6">Get Started</h2>
            
            {nostrAvailable ? (
              <button
                onClick={handleNostrLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-bold text-lg transition mb-4"
              >
                Connect with Nostr 🔑
              </button>
            ) : (
              <div className="bg-yellow-900 border border-yellow-600 rounded p-4 mb-4 text-center">
                <p className="text-yellow-200 mb-3">
                  Nostr extension not found. Install one:
                </p>
                <div className="flex gap-4 justify-center">
                  <a href="https://getalby.com" target="_blank" rel="noopener noreferrer" className="bg-yellow-700 hover:bg-yellow-600 px-4 py-2 rounded transition">
                    Alby
                  </a>
                  <a href="https://nos2x.com" target="_blank" rel="noopener noreferrer" className="bg-yellow-700 hover:bg-yellow-600 px-4 py-2 rounded transition">
                    nos2x
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Template Creation Step */}
        {step === 'template' && user && (
          <form onSubmit={handleCreateTemplate} className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <h2 className="text-3xl font-bold mb-6">Create Your First Template</h2>

            <div className="mb-6">
              <label className="block text-white font-bold mb-2">Template Name</label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Daily Excellence"
                required
                className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white placeholder-gray-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white font-bold mb-2">Description</label>
              <textarea
                value={templateDesc}
                onChange={(e) => setTemplateDesc(e.target.value)}
                placeholder="What's this template about?"
                className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white placeholder-gray-500 h-20"
              />
            </div>

            {/* Goals */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-green-400 mb-4">Goals ✓</h3>
              <div className="space-y-3 mb-4">
                {goals.map((goal) => (
                  <div key={goal.id} className="flex gap-3">
                    <input
                      type="text"
                      value={goal.name}
                      onChange={(e) => handleGoalChange(goal.id, 'name', e.target.value)}
                      placeholder="Goal name"
                      required
                      className="flex-1 bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white placeholder-gray-500"
                    />
                    <input
                      type="number"
                      value={goal.weight}
                      onChange={(e) => handleGoalChange(goal.id, 'weight', parseInt(e.target.value))}
                      placeholder="Weight %"
                      min="1"
                      max="100"
                      className="w-20 bg-gray-700 border border-gray-600 rounded px-2 py-2 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => removeGoal(goal.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addGoal}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition"
              >
                + Add Goal
              </button>
            </div>

            {/* Deterrents */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-red-400 mb-4">Deterrents ✗</h3>
              <div className="space-y-3 mb-4">
                {deterrents.map((deterrent) => (
                  <div key={deterrent.id} className="flex gap-3">
                    <input
                      type="text"
                      value={deterrent.name}
                      onChange={(e) => handleDeterrentChange(deterrent.id, 'name', e.target.value)}
                      placeholder="Deterrent name"
                      required
                      className="flex-1 bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white placeholder-gray-500"
                    />
                    <input
                      type="number"
                      value={deterrent.weight}
                      onChange={(e) => handleDeterrentChange(deterrent.id, 'weight', parseInt(e.target.value))}
                      placeholder="Weight %"
                      min="1"
                      max="100"
                      className="w-20 bg-gray-700 border border-gray-600 rounded px-2 py-2 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => removeDeterrent(deterrent.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addDeterrent}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition"
              >
                + Add Deterrent
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-bold text-lg transition"
            >
              Create Template
            </button>
          </form>
        )}

        {/* Templates List Step */}
        {step === 'templates' && user && (
          <div>
            <h2 className="text-3xl font-bold mb-8">Your Templates</h2>
            
            {templates.length === 0 ? (
              <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 text-center">
                <p className="text-gray-300 mb-4">No templates yet. Create one!</p>
                <button
                  onClick={() => setStep('template')}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
                >
                  Create Template
                </button>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {templates.map((template) => (
                  <div key={template.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                    <p className="text-gray-400 mb-4">{template.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Goals: {template.goals.length}</p>
                        <ul className="text-gray-300">
                          {template.goals.map((g) => (
                            <li key={g.id}>• {g.name} ({g.weight}%)</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-gray-400">Deterrents: {template.deterrents.length}</p>
                        <ul className="text-gray-300">
                          {template.deterrents.map((d) => (
                            <li key={d.id}>• {d.name} ({d.weight}%)</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => setStep('template')}
                className="flex-1 bg-green-600 hover:bg-green-700 px-6 py-3 rounded font-bold transition"
              >
                Create Another Template
              </button>
              <Link
                href="/app"
                className="flex-1 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-bold transition text-center"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
