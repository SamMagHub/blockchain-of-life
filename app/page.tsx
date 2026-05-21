import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="border-b border-orange-600/20 sticky top-0 z-50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl sm:text-3xl font-black tracking-tighter">
            <span className="text-orange-500">⛓</span>
            <span className="text-slate-400">/</span>
            <span className="text-white">BLOCKCHAIN</span>
          </div>
          <Link
            href="/app"
            className="btn-orange px-6 py-2 rounded-lg text-sm font-bold transition"
          >
            ENTER
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-12">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-tight">
            Your Life is a
            <span className="block text-orange-500">Blockchain</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Define your goals. Reflect daily. Build your chain. <br />
            <span className="text-slate-500">Immutable. Decentralized. Yours.</span>
          </p>
          <Link
            href="/app"
            className="inline-block btn-orange px-8 py-4 rounded-lg font-bold text-lg transition"
          >
            Start Building ⛓️
          </Link>
        </div>

        {/* Block Preview */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-16">
          <div className="block-full w-20 h-20 rounded-lg flex items-center justify-center font-bold text-xl border border-white/10">
            100%
          </div>
          <div className="block-partial w-20 h-20 rounded-lg flex items-center justify-center font-bold text-xl border border-white/10">
            65%
          </div>
          <div className="block-empty w-20 h-20 rounded-lg flex items-center justify-center font-bold text-xl border border-white/10">
            0%
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-orange-600/10">
        <h2 className="text-4xl font-black mb-12 text-center">How It Works</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-8">
            <div className="text-4xl mb-4">01</div>
            <h3 className="text-xl font-bold mb-3 text-orange-500">Define</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Create a template with your goals and deterrents. Assign weights based on importance.
            </p>
          </div>

          <div className="card p-8">
            <div className="text-4xl mb-4">02</div>
            <h3 className="text-xl font-bold mb-3 text-orange-500">Reflect</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Each morning, reflect on yesterday. Mark goals completed and deterrents that occurred.
            </p>
          </div>

          <div className="card p-8">
            <div className="text-4xl mb-4">03</div>
            <h3 className="text-xl font-bold mb-3 text-orange-500">Build</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your reflection becomes an immutable block. Watch your chain grow over time.
            </p>
          </div>
        </div>
      </section>

      {/* Block States */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-orange-600/10">
        <h2 className="text-4xl font-black mb-12 text-center">Block States</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-8">
            <div className="block-full w-24 h-24 rounded-lg mx-auto mb-6 flex items-center justify-center border border-white/10">
              <span className="text-white font-bold text-2xl">✓</span>
            </div>
            <h3 className="text-lg font-bold text-orange-500 mb-2 text-center">FULL</h3>
            <p className="text-slate-400 text-sm text-center">
              All goals completed + zero deterrents. Perfect commitment.
            </p>
          </div>

          <div className="card p-8">
            <div className="block-partial w-24 h-24 rounded-lg mx-auto mb-6 flex items-center justify-center border border-white/10">
              <span className="text-white font-bold text-2xl">◐</span>
            </div>
            <h3 className="text-lg font-bold text-amber-600 mb-2 text-center">PARTIAL</h3>
            <p className="text-slate-400 text-sm text-center">
              Some progress. Life happens. Keep going.
            </p>
          </div>

          <div className="card p-8">
            <div className="block-empty w-24 h-24 rounded-lg mx-auto mb-6 flex items-center justify-center border border-white/10">
              <span className="text-white font-bold text-2xl">✗</span>
            </div>
            <h3 className="text-lg font-bold text-slate-500 mb-2 text-center">EMPTY</h3>
            <p className="text-slate-400 text-sm text-center">
              No progress today. Tomorrow is a fresh block.
            </p>
          </div>
        </div>
      </section>

      {/* Why Bitcoin */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-orange-600/10">
        <h2 className="text-4xl font-black mb-12">Bitcoin Principles</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="text-3xl">🔗</div>
            <div>
              <h4 className="font-bold text-orange-500 mb-2">Immutable</h4>
              <p className="text-slate-400 text-sm">Blocks cannot be changed once created. Your record is permanent.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-3xl">🌐</div>
            <div>
              <h4 className="font-bold text-orange-500 mb-2">Decentralized</h4>
              <p className="text-slate-400 text-sm">No central authority. Your data stays on your device.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-3xl">🔑</div>
            <div>
              <h4 className="font-bold text-orange-500 mb-2">Your Keys</h4>
              <p className="text-slate-400 text-sm">Nostr authentication. No passwords. No sign-up. Just you.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-3xl">⚡</div>
            <div>
              <h4 className="font-bold text-orange-500 mb-2">Proof of Work</h4>
              <p className="text-slate-400 text-sm">Daily reflection is the work. Blocks are the proof.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-orange-600/10 text-center">
        <h2 className="text-4xl font-black mb-6">You work 100,000+ hours.</h2>
        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
          How many will you spend building commitment to what matters?
        </p>
        <Link
          href="/app"
          className="inline-block btn-orange px-8 py-4 rounded-lg font-bold text-lg transition"
        >
          Start Your Blockchain
        </Link>
        <p className="text-slate-500 text-sm mt-8">
          Uses Nostr • Open Source • No Passwords • Your Data
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-600/10 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p className="mb-4">⛓️ Blockchain of Life • Built with Bitcoin principles</p>
          <p>
            <a href="https://github.com/SamMagHub/blockchain-of-life" className="text-orange-500 hover:text-orange-400 transition">
              Open Source on GitHub
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
