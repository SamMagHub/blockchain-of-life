import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation */}
      <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">⛓️ Blockchain of Life</div>
          <Link
            href="/app"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
          >
            Enter App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Your Life is a Blockchain
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            A personal ledger of daily commitment. Every day is a block. 
            Build your chain with intention, accountability, and Bitcoin principles.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3">Define Your Goals</h3>
            <p className="text-gray-300">
              Create a template with the goals and deterrents that matter to you. 
              Assign weights to reflect importance.
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-3">Daily Reflection</h3>
            <p className="text-gray-300">
              Each morning, reflect on yesterday. Did you complete your goals? 
              Did any deterrents occur? Create your block.
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <div className="text-4xl mb-4">⛓️</div>
            <h3 className="text-xl font-bold mb-3">Build Your Chain</h3>
            <p className="text-gray-300">
              Blocks are immutable. See your chain grow. Track streaks, 
              consistency, and commitment over time.
            </p>
          </div>
        </div>

        {/* Block States */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">How Blocks Work</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Full Block ✅</h3>
                <div className="w-12 h-12 bg-green-600 rounded-lg"></div>
              </div>
              <p className="text-gray-300">
                All goals completed AND zero deterrents. 
                Your commitment was unwavering.
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Partial Block ⚠️</h3>
                <div className="w-12 h-12 bg-yellow-500 rounded-lg"></div>
              </div>
              <p className="text-gray-300">
                Some progress, but not perfect. 
                Life happens. Keep going.
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Empty Block ❌</h3>
                <div className="w-12 h-12 bg-red-600 rounded-lg"></div>
              </div>
              <p className="text-gray-300">
                No progress or all deterrents occurred. 
                Tomorrow is a fresh block.
              </p>
            </div>
          </div>
        </div>

        {/* Key Rules */}
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 mb-16">
          <h2 className="text-2xl font-bold mb-6">Key Rules</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-green-400 font-bold">→</span>
              <span>A block can only be FULL if ALL goals are completed AND NO deterrents occur</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 font-bold">→</span>
              <span>Each goal and deterrent has a weight—your commitment level</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 font-bold">→</span>
              <span>Blocks are immutable once created—this is your real record</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 font-bold">→</span>
              <span>See your chain grow. Track streaks. Measure commitment over time</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/app"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-bold text-lg transition"
          >
            Start Building Your Blockchain
          </Link>
          <p className="text-gray-400 text-sm mt-4">
            No sign-up required. Uses Nostr for authentication. Your data stays on your device.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 mt-20 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-400 text-sm">
          <p>🧱 Blockchain of Life • Built with Bitcoin principles</p>
          <p className="mt-2">
            <a href="https://github.com/sammagner/blockchain-of-life" className="text-blue-400 hover:text-blue-300">
              Open Source on GitHub
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
