'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, getUserTemplates, getUserBlockchain, getBlockForDate } from '@/lib/storage';
import { User, BlockTemplate, Block } from '@/lib/storage';
import Dashboard from '@/components/Dashboard';
import BlockTimeline from '@/components/BlockTimeline';
import BlockCalendar from '@/components/BlockCalendar';
import ReflectionForm from '@/components/ReflectionForm';
import Link from 'next/link';

export default function AppPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [templates, setTemplates] = useState<BlockTemplate[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [showReflectionForm, setShowReflectionForm] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<BlockTemplate | null>(null);
  const [view, setView] = useState<'timeline' | 'calendar'>('timeline');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/setup');
      return;
    }
    setUser(currentUser);

    const userTemplates = getUserTemplates(currentUser.id);
    setTemplates(userTemplates);

    const userBlocks = getUserBlockchain(currentUser.id);
    setBlocks(userBlocks);

    if (userTemplates.length > 0 && !selectedTemplate) {
      setSelectedTemplate(userTemplates[0]);
    }
  }, [router, selectedTemplate]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  // Check if there's a reflection for today
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const todayBlock = getBlockForDate(user.id, today);
  const yesterdayBlock = getBlockForDate(user.id, yesterday);

  // Determine if we should show reflection form
  const shouldShowReflectionPrompt = !yesterdayBlock && new Date().getHours() > 8;

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-orange-600/20 sticky top-0 z-50 backdrop-blur bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter">
                <span className="text-orange-500">⛓</span> {user.username}
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {templates.length} template • {blocks.length} blocks
              </p>
            </div>
            <div className="flex gap-3">
              {selectedTemplate && (
                <button
                  onClick={() => setShowReflectionForm(true)}
                  className="btn-orange px-4 py-2 rounded-lg transition text-sm font-bold"
                >
                  Reflect
                </button>
              )}
              <Link href="/setup" className="btn-ghost px-4 py-2 rounded-lg transition text-sm font-bold">
                Templates
              </Link>
              <button
                onClick={() => {
                  localStorage.clear();
                  router.push('/');
                }}
                className="btn-ghost px-4 py-2 rounded-lg transition text-sm font-bold"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Reflection Prompt */}
        {shouldShowReflectionPrompt && selectedTemplate && !showReflectionForm && (
          <div className="card border-orange-600/50 bg-orange-600/10 p-6 mb-8 flex justify-between items-center rounded-lg">
            <div>
              <h3 className="text-lg font-bold text-orange-500 mb-2">Time to Reflect</h3>
              <p className="text-slate-400 text-sm">
                Good morning! How was yesterday? {selectedTemplate.name}
              </p>
            </div>
            <button
              onClick={() => setShowReflectionForm(true)}
              className="btn-orange px-6 py-2 rounded-lg transition font-bold text-sm whitespace-nowrap ml-4"
            >
              Reflect
            </button>
          </div>
        )}

        {/* Reflection Form Modal */}
        {showReflectionForm && selectedTemplate && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="max-w-2xl w-full">
              <ReflectionForm
                template={selectedTemplate}
                user_id={user.id}
                date={yesterday}
                existing_block={yesterdayBlock}
                onSubmit={(block) => {
                  setBlocks([...blocks, block]);
                  setShowReflectionForm(false);
                }}
                onCancel={() => setShowReflectionForm(false)}
              />
            </div>
          </div>
        )}

        {/* Stats Dashboard */}
        <Dashboard user_id={user.id} />

        {/* View Toggle */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setView('timeline')}
            className={`px-6 py-2 rounded-lg transition font-bold text-sm ${
              view === 'timeline'
                ? 'btn-orange'
                : 'btn-ghost'
            }`}
          >
            Timeline
          </button>
          <button
            onClick={() => setView('calendar')}
            className={`px-6 py-2 rounded-lg transition font-bold text-sm ${
              view === 'calendar'
                ? 'btn-orange'
                : 'btn-ghost'
            }`}
          >
            Calendar
          </button>
        </div>

        {/* Blockchain View */}
        {templates.length === 0 ? (
          <div className="text-center py-16 card">
            <p className="text-slate-400 mb-4">No templates yet. Create one to start your blockchain.</p>
            <Link
              href="/setup"
              className="inline-block btn-orange px-6 py-2 rounded-lg transition font-bold"
            >
              Create Template
            </Link>
          </div>
        ) : (
          <>
            {selectedTemplate && (
              <div className="mb-6 pb-4 border-b border-orange-600/20">
                <p className="text-slate-400 text-sm">
                  <span className="text-orange-500 font-bold">{selectedTemplate.name}</span>
                </p>
              </div>
            )}
            
            {view === 'timeline' && (
              <BlockTimeline
                blocks={blocks}
                template={selectedTemplate || undefined}
              />
            )}

            {view === 'calendar' && (
              <BlockCalendar
                blocks={blocks}
                onBlockClick={(block) => console.log('Block clicked:', block)}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
