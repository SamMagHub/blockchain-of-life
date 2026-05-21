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
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-orange-600/20 sticky top-0 z-50 backdrop-blur bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black tracking-tighter">
            <span className="text-orange-500">⛓</span>
            <span className="text-slate-400">/</span>
            <span className="text-white">BLOCKCHAIN</span>
          </Link>
          {user && (
            <button
              onClick={() => {
                localStorage.clear();
                setUser(null);
                setStep('auth');
              }}
              className="btn-ghost px-4 py-2 rounded-lg transition text-sm font-bold"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Auth Step */}
        {step === 'auth' && (
          <div className="card p-8 rounded-lg max-w-md mx-auto border-orange-600/20">
            <h2 className="text-3xl font-black mb-6 text-orange-500">Get Started</h2>
            
            {nostrAvailable ? (
              <button
                onClick={handleNostrLogin}
                className="w-full btn-orange px-6 py-3 rounded-lg font-bold text-lg transition"
              >
                Connect with Nostr 🔑
              </button>
            ) : (
              <div className="bg-orange-600/10 border border-orange-600/30 rounded-lg p-4 mb-4">
                <p className="text-orange-400 text-sm mb-3">
                  Nostr extension not found. Install one:
                </p>
                <div className="flex gap-3">
                  <a href="https://getalby.com" target="_blank" rel="noopener noreferrer" className="flex-1 bg-orange-600/20 hover:bg-orange-600/30 px-3 py-2 rounded transition text-center text-sm font-bold text-orange-400">
                    Alby
                  </a>
                  <a href="https://nos2x.com" target="_blank" rel="noopener noreferrer" className="flex-1 bg-orange-600/20 hover:bg-orange-600/30 px-3 py-2 rounded transition text-center text-sm font-bold text-orange-400">
                    nos2x
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Template Creation Step */}
        {step === 'template' && user && (
          <form onSubmit={handleCreateTemplate} className="card p-8 rounded-lg border-orange-600/20">
            <h2 className="text-3xl font-black mb-6 text-orange-500">Create Template</h2>

            <div className="mb-6">
              <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wider">Name</label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Daily Excellence"
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
            </div>

            <div className="mb-8">
              <label className="block text-white font-bold mb-2 text-sm uppercase tracking-wider">Description</label>
              <textarea
                value={templateDesc}
                onChange={(e) => setTemplateDesc(e.target.value)}
                placeholder="What's this template about?"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 h-20 focus:border-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
            </div>

            {/* Goals */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-orange-500 mb-4 uppercase tracking-wider">✓ Goals</h3>
              <div className="space-y-3 mb-4">
                {goals.map((goal) => (
                  <div key={goal.id} className="flex gap-3">
                    <input
                      type="text"
                      value={goal.name}
                      onChange={(e) => handleGoalChange(goal.id, 'name', e.target.value)}
                      placeholder="Goal name"
                      required
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-orange-600 focus:outline-none"
                    />
                    <input
                      type="number"
                      value={goal.weight}
                      onChange={(e) => handleGoalChange(goal.id, 'weight', parseInt(e.target.value))}
                      placeholder="%"
                      min="1"
                      max="100"
                      className="w-20 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-white focus:border-orange-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeGoal(goal.id)}
                      className="btn-ghost px-3 py-2 rounded-lg transition text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addGoal}
                className="btn-ghost px-4 py-2 rounded-lg transition text-sm font-bold"
              >
                + Add Goal
              </button>
            </div>

            {/* Deterrents */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-red-500 mb-4 uppercase tracking-wider">✗ Deterrents</h3>
              <div className="space-y-3 mb-4">
                {deterrents.map((deterrent) => (
                  <div key={deterrent.id} className="flex gap-3">
                    <input
                      type="text"
                      value={deterrent.name}
                      onChange={(e) => handleDeterrentChange(deterrent.id, 'name', e.target.value)}
                      placeholder="Deterrent name"
                      required
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-orange-600 focus:outline-none"
                    />
                    <input
                      type="number"
                      value={deterrent.weight}
                      onChange={(e) => handleDeterrentChange(deterrent.id, 'weight', parseInt(e.target.value))}
                      placeholder="%"
                      min="1"
                      max="100"
                      className="w-20 bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-white focus:border-orange-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeDeterrent(deterrent.id)}
                      className="btn-ghost px-3 py-2 rounded-lg transition text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addDeterrent}
                className="btn-ghost px-4 py-2 rounded-lg transition text-sm font-bold"
              >
                + Add Deterrent
              </button>
            </div>

            <button
              type="submit"
              className="w-full btn-orange py-3 rounded-lg font-bold text-lg transition"
            >
              Create Template
            </button>
          </form>
        )}

        {/* Templates List Step */}
        {step === 'templates' && user && (
          <div>
            <h2 className="text-3xl font-black mb-8 text-orange-500">Your Templates</h2>
            
            {templates.length === 0 ? (
              <div className="card p-8 rounded-lg text-center border-orange-600/20">
                <p className="text-slate-400 mb-4">No templates yet. Create one!</p>
                <button
                  onClick={() => setStep('template')}
                  className="btn-orange px-6 py-2 rounded-lg transition font-bold"
                >
                  Create Template
                </button>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {templates.map((template) => (
                  <div key={template.id} className="card p-6 rounded-lg border-orange-600/20">
                    <h3 className="text-lg font-bold text-orange-500 mb-2">{template.name}</h3>
                    <p className="text-slate-400 text-sm mb-4">{template.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-400 uppercase tracking-wider mb-2">Goals</p>
                        <ul className="text-slate-300 space-y-1">
                          {template.goals.map((g) => (
                            <li key={g.id}>• {g.name} ({g.weight}%)</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-slate-400 uppercase tracking-wider mb-2">Deterrents</p>
                        <ul className="text-slate-300 space-y-1">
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
                className="flex-1 btn-orange px-6 py-3 rounded-lg font-bold transition"
              >
                + Create
              </button>
              <Link
                href="/app"
                className="flex-1 btn-ghost px-6 py-3 rounded-lg font-bold transition text-center"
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
