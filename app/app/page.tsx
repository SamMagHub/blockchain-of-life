'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, getUserTemplates, getUserBlockchain, getBlockForDate } from '@/lib/storage';
import { User, BlockTemplate, Block } from '@/lib/storage';
import Dashboard from '@/components/Dashboard';
import BlockTimeline from '@/components/BlockTimeline';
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
    return <div className="text-white">Loading...</div>;
  }

  // Check if there's a reflection for today
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const todayBlock = getBlockForDate(user.id, today);
  const yesterdayBlock = getBlockForDate(user.id, yesterday);

  // Determine if we should show reflection form
  const shouldShowReflectionPrompt = !yesterdayBlock && new Date().getHours() > 8;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">⛓️ {user.username}'s Blockchain</h1>
            <p className="text-gray-400 text-sm">{templates.length} template(s) • {blocks.length} blocks</p>
          </div>
          <div className="flex gap-4">
            {selectedTemplate && (
              <button
                onClick={() => setShowReflectionForm(true)}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition"
              >
                Reflect on Yesterday
              </button>
            )}
            <Link href="/setup" className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition">
              Templates
            </Link>
            <button
              onClick={() => {
                localStorage.clear();
                router.push('/');
              }}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Reflection Prompt */}
        {shouldShowReflectionPrompt && selectedTemplate && !showReflectionForm && (
          <div className="bg-blue-900 border border-blue-600 rounded-lg p-6 mb-8 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold mb-2">Time to Reflect!</h3>
              <p className="text-blue-200">
                Good morning! How was yesterday? Reflect on your {selectedTemplate.name} template.
              </p>
            </div>
            <button
              onClick={() => setShowReflectionForm(true)}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition font-bold whitespace-nowrap ml-4"
            >
              Start Reflection
            </button>
          </div>
        )}

        {/* Reflection Form Modal */}
        {showReflectionForm && selectedTemplate && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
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
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setView('timeline')}
            className={`px-6 py-2 rounded transition ${
              view === 'timeline'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Timeline View
          </button>
          <button
            onClick={() => setView('calendar')}
            className={`px-6 py-2 rounded transition ${
              view === 'calendar'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Calendar View
          </button>
        </div>

        {/* Blockchain View */}
        {templates.length === 0 ? (
          <div className="text-center py-16 bg-gray-800 rounded-lg border border-gray-700">
            <p className="text-gray-300 mb-4">No templates yet. Create one to get started!</p>
            <Link
              href="/setup"
              className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
            >
              Create Template
            </Link>
          </div>
        ) : (
          <>
            {selectedTemplate && (
              <div className="mb-6">
                <p className="text-gray-400 text-sm">Currently viewing: <span className="text-white font-bold">{selectedTemplate.name}</span></p>
              </div>
            )}
            
            {view === 'timeline' && (
              <BlockTimeline
                blocks={blocks}
                template={selectedTemplate || undefined}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
