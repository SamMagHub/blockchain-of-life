# ⛓️ Blockchain of Life

Your personal blockchain. A daily ledger of commitment using Bitcoin principles.

## What Is It?

**Blockchain of Life** is a personal accountability tool inspired by memento mori charts and Bitcoin's immutable ledger. Each day, you reflect on whether you stayed true to your defined goals and avoided deterrents. Your reflection becomes an immutable "block" in your personal chain.

### The Core Concept

1. **Define Your Template**: Set 2-5 personal goals and 2-5 deterrents with weighted importance
2. **Daily Reflection**: Each morning, reflect on the previous day
3. **Create Your Block**: Mark which goals you completed and which deterrents occurred
4. **Build Your Chain**: Blocks are saved permanently. Watch your chain grow
5. **Track Commitment**: See your streaks, fill percentages, and patterns over time

### Block States

- **FULL ✅** - All goals completed + zero deterrents = 100% success
- **PARTIAL ⚠️** - Some progress but imperfect (0-99%)
- **EMPTY ❌** - No goals or all deterrents occurred = 0%

## Why Bitcoin Principles?

1. **Immutability**: Blocks cannot be changed or deleted (permanent record)
2. **Transparency**: Your blockchain is visible and auditable (by you)
3. **Decentralization**: No central authority controls your data (it's local)
4. **Proof of Work**: Daily reflection is the work; the block is the proof
5. **Chain of Custody**: Each day links to the previous, building commitment

## Features

### MVP (Phase 1) ✅
- [x] Nostr authentication (no sign-up, no passwords)
- [x] Create block templates (goals + deterrents)
- [x] Daily reflection form
- [x] Block calculation (full/partial/empty)
- [x] Timeline view (scrollable blocks)
- [x] Dashboard stats (total blocks, full blocks, streaks, avg fill %)

### Phase 2 (Next)
- [ ] Calendar view (monthly grid of blocks)
- [ ] Advanced analytics (best/worst months, patterns)
- [ ] Nostr publishing (share blocks to Nostr relay)
- [ ] Public profiles (share your blockchain with others)

### Phase 3 (Future)
- [ ] Multiple templates per user
- [ ] Template marketplace (discover other people's templates)
- [ ] Blockchain verification (hash chain integrity)
- [ ] Mobile app
- [ ] Community insights

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- A Nostr extension (Alby, nos2x, or similar)

### Installation

```bash
# Clone the repo
git clone https://github.com/sammagner/blockchain-of-life
cd blockchain-of-life

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### First Run

1. Click "Connect with Nostr" on the setup page
2. Approve the connection in your Nostr extension
3. Create your first block template (goals + deterrents)
4. Start reflecting on your days!

## How It Works

### Block Fullness Calculation

```
goal_fill = (completed_goal_weights / total_goal_weights) × 100
deterrent_penalty = (occurred_deterrent_weights / total_deterrent_weights) × 100

fill_percentage = max(0, goal_fill - deterrent_penalty)

is_full = (goal_fill == 100 AND deterrent_penalty == 0)
```

### Example

**Template:**
- Goals: Eat Healthy (40%), Workout (40%), Sleep 7h (20%)
- Deterrents: Fast Food (50%), Skipped Workout (50%)

**Scenario 1: Perfect Day**
- Completed: All goals
- Occurred: No deterrents
- Result: **100% FULL ✅**

**Scenario 2: Good Effort, One Slip**
- Completed: All goals
- Occurred: Fast Food (-50% deterrent penalty)
- Result: **50% PARTIAL** (because any deterrent prevents full block)

**Scenario 3: Rough Day**
- Completed: Eat Healthy, Sleep (80% goals)
- Occurred: Skipped Workout, Fast Food (100% deterrent penalty)
- Result: **0% EMPTY** (deterrents override all goals)

## Data Structure

### User (via Nostr)
```typescript
interface User {
  id: string;           // Nostr pubkey
  username: string;     // Display name
  nostr_pubkey: string; // Authenticated via NIP-07
  public_profile: boolean;
  created_at: string;
}
```

### BlockTemplate
```typescript
interface BlockTemplate {
  id: string;
  user_id: string;
  name: string;
  goals: Goal[];
  deterrents: Deterrent[];
  created_at: string;
}
```

### Block (Immutable Entry)
```typescript
interface Block {
  id: string;
  user_id: string;
  template_id: string;
  date: string;                    // YYYY-MM-DD
  completed_goals: string[];       // Goal IDs
  occurred_deterrents: string[];   // Deterrent IDs
  fill_percentage: number;         // 0-100
  is_full: boolean;
  state: 'full' | 'partial' | 'empty';
  hash: string;                    // SHA256 for integrity
  created_at: string;
}
```

## Architecture

### Frontend
- **Framework**: Next.js 14 (React + TypeScript)
- **Styling**: Tailwind CSS
- **Auth**: Nostr (NIP-07 browser extension)
- **State**: React hooks + localStorage

### Storage (MVP)
- **Client-side**: localStorage (no backend needed)
- **Future**: Supabase PostgreSQL for cloud sync

### Deployment
- **Host**: Vercel (free)
- **Domain**: Custom domain or vercel.app
- **GitHub**: Public repository

## Usage Examples

### Example 1: Fitness Focus
```
Template: "Fitness Commitment"

Goals:
- Workout 30min (40%)
- Eat under 2000cal (40%)
- Stretch (20%)

Deterrents:
- Skipped workout (50%)
- Ate junk food (50%)
```

### Example 2: Work-Life Balance
```
Template: "Balanced Life"

Goals:
- Focused work (35%)
- Quality time with family (35%)
- Personal project (30%)

Deterrents:
- Worked past 8pm (40%)
- Skipped family time (40%)
- Got sidetracked online (20%)
```

## Command Reference

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Run production build
npm run lint         # Run ESLint
```

## Project Structure

```
blockchain-of-life/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── app/
│   │   └── page.tsx         # Main dashboard
│   └── setup/
│       └── page.tsx         # Setup / template creation
├── components/
│   ├── BlockDisplay.tsx      # Single block visualization
│   ├── BlockTimeline.tsx     # Timeline view
│   ├── BlockCalendar.tsx     # Calendar view
│   ├── ReflectionForm.tsx    # Daily reflection form
│   └── Dashboard.tsx         # Stats dashboard
├── lib/
│   ├── block-logic.ts        # Block calculation
│   ├── nostr.ts              # Nostr integration
│   └── storage.ts            # localStorage management
├── public/
├── ARCHITECTURE.md           # Technical architecture
└── README.md                 # This file
```

## Roadmap

### Q3 2026
- [ ] Beta testing with 10 users
- [ ] Calendar view implementation
- [ ] Basic Nostr publishing
- [ ] Public profile sharing

### Q4 2026
- [ ] Advanced analytics dashboard
- [ ] Multiple templates per user
- [ ] Cloud backup (Supabase)
- [ ] Mobile-friendly responsive design

### 2027
- [ ] iOS/Android native app
- [ ] Template marketplace
- [ ] Community features
- [ ] AI insights (optional)

## Contributing

This is an open-source project. Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

### Nostr Extensions
- [Alby](https://getalby.com) - Multi-platform
- [nos2x](https://nos2x.com) - Chrome/Firefox
- [Nostr Connect](https://github.com/nostr-protocol/nips/blob/master/47.md) - Mobile apps

### Resources
- [Nostr Protocol](https://nostr.how/)
- [Bitcoin Whitepaper](https://bitcoin.org/bitcoin.pdf)
- [NIP-07 Spec](https://github.com/nostr-protocol/nips/blob/master/07.md)

## Author

Built by [@sammagner](https://twitter.com/sammagner) with ❤️

## Join the Community

- **Nostr**: Find me on any Nostr client (@sammagner)
- **GitHub**: Star ⭐ the repo to show support
- **Share**: Spread the word about Blockchain of Life

---

## The Philosophy

> "You work ~100,000 hours in your lifetime. How many of those hours do you spend building commitment to what matters to you?"

Blockchain of Life is a tool to close that gap. It's not about perfection—it's about **consistency, accountability, and seeing your commitment compound over time**.

Think of it like Bitcoin: slow, steady, immutable proof of work. Each full block is a small victory. String them together, and you build something real.

**Start building your blockchain today.** 🧱⛓️
