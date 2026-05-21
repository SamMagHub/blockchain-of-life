# Blockchain of Life - Architecture & Logic

## Core Concept

A personal blockchain where users define daily goals and deterrents. Each day, users reflect on the previous day and create a "block" that's permanently saved to their personal chain. Blocks are:

- **FULL**: All goals completed AND zero deterrents occurred
- **PARTIAL**: Some goals completed and/or some deterrents occurred
- **EMPTY**: No goals completed OR all deterrents occurred

## Block Fullness Calculation

### Rules
1. **To be FULL:** ALL goals must be completed AND NO deterrents can occur
2. **To be EMPTY:** No goals completed OR all/most deterrents occurred
3. **Otherwise:** PARTIAL

### Fill Percentage Calculation
```
goal_fill = (sum of completed goal weights / total goal weights) × 100
deterrent_penalty = (sum of occurred deterrent weights / total deterrent weights) × 100

fill_percentage = max(0, goal_fill - deterrent_penalty)

is_full = (goal_fill == 100 AND deterrent_penalty == 0)
```

### Example
Template:
- Goals: Eat Healthy (40%), Workout (40%), Sleep 7h (20%)
- Deterrents: Fast Food (50%), Skipped Workout (50%)

Scenario 1: Completed all goals, no deterrents
- goal_fill = 100%
- deterrent_penalty = 0%
- fill_percentage = 100% → **FULL** ✅

Scenario 2: Completed goals, but ate fast food
- goal_fill = 100%
- deterrent_penalty = 50%
- fill_percentage = 50% → **PARTIAL** (because any deterrent = can't be full)

Scenario 3: Missed workout, no deterrents
- goal_fill = 80% (workout missed)
- deterrent_penalty = 0%
- fill_percentage = 80% → **PARTIAL** ⚠️

Scenario 4: No action at all
- goal_fill = 0%
- deterrent_penalty = 0%
- fill_percentage = 0% → **EMPTY** ❌

## Data Model

### User
```typescript
interface User {
  id: string;           // UUID
  nostr_pubkey: string; // Unique identifier from Nostr
  username: string;     // Display name
  public_profile: boolean;
  created_at: Date;
}
```

### BlockTemplate
```typescript
interface BlockTemplate {
  id: string;
  user_id: string;
  name: string;
  description: string;
  goals: Goal[];
  deterrents: Deterrent[];
  created_at: Date;
}

interface Goal {
  id: string;
  name: string;
  weight: number;      // 0-100, should sum to ~100
  order: number;
}

interface Deterrent {
  id: string;
  name: string;
  weight: number;      // 0-100, should sum to ~100
  order: number;
}
```

### Block (Immutable Entry)
```typescript
interface Block {
  id: string;
  user_id: string;
  template_id: string;
  date: string;               // YYYY-MM-DD (day being reflected on)
  completed_goals: string[];  // Goal IDs completed
  occurred_deterrents: string[]; // Deterrent IDs that occurred
  
  // Computed on save:
  fill_percentage: number;    // 0-100
  is_full: boolean;
  block_state: "full" | "partial" | "empty";
  
  // For blockchain integrity:
  hash: string;               // SHA256 of block data
  previous_hash?: string;     // Hash of previous block (optional, for chain verification)
  
  // Nostr integration:
  nostr_event_id?: string;    // If published to Nostr
  
  created_at: Date;           // When this block entry was created
}
```

## User Journey

### 1. Onboarding
- User clicks "Connect with Nostr"
- Browser extension (NIP-07) prompts user to sign message
- User is identified by pubkey
- User creates username and profile
- **First time:** User creates BlockTemplate with goals and deterrents

### 2. Daily Reflection (happens tomorrow morning)
- User sees form: "Reflect on [Yesterday's Date]"
- Checkboxes for each goal: "Did you complete this?"
- Checkboxes for each deterrent: "Did this happen?"
- User submits
- Block is created and saved (immutable)
- User sees their new block with fill_percentage and state

### 3. Visualization
- **Timeline View:** Scrollable list of blocks (newest first)
  - Shows date, block state (full/partial/empty), fill %
  - Can click to see details

- **Calendar View:** Monthly grid
  - Each day is a small block visualization
  - Color-coded: Green (full), Yellow (partial), Red (empty)
  - Shows month overview of consistency

- **Dashboard:**
  - Current streak (consecutive full blocks)
  - All-time full blocks vs total
  - Fill % average
  - Best/worst months
  - Publish to Nostr button

## Tech Stack

- **Frontend:** Next.js 14 with TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Auth:** Nostr (NIP-07)
- **Visualization:** React + D3.js / Custom SVG
- **Nostr Integration:** nostr-tools library
- **Deployment:** GitHub + Vercel

## File Structure

```
/app
  /layout.tsx            # Global layout + Nostr provider
  /page.tsx              # Landing page
  /dashboard
    /page.tsx            # User dashboard
  /setup
    /page.tsx            # Template creation
  /reflect
    /page.tsx            # Daily reflection form
  /timeline
    /page.tsx            # Block timeline view
  /calendar
    /page.tsx            # Monthly calendar view
  /api
    /blocks              # CRUD for blocks
    /templates           # CRUD for templates
    /nostr               # Nostr publishing

/components
  /Block.tsx             # Single block visualization
  /BlockTimeline.tsx     # Timeline of blocks
  /BlockCalendar.tsx     # Monthly calendar view
  /ReflectionForm.tsx    # Daily reflection form
  /NostrAuth.tsx         # Login/connect flow

/lib
  /supabase.ts           # Supabase client
  /nostr.ts              # Nostr utilities
  /block-logic.ts        # Block fill calculation
  /storage.ts            # Local/remote storage
```

## MVP Features (Phase 1)

- [x] Nostr auth (sign in with extension)
- [x] Create block template
- [x] Daily reflection form
- [x] Block calculation & storage
- [x] Timeline view
- [x] Basic stats

## Phase 2 Features

- [ ] Calendar view
- [ ] Streaks & analytics
- [ ] Nostr publish integration
- [ ] Public profile sharing
- [ ] Blockchain verification (hash chain)
- [ ] Export data

## Phase 3 Features

- [ ] Multiple templates
- [ ] Template sharing/discovery
- [ ] Community insights
- [ ] Mobile app
- [ ] Nostr relay integration
