/**
 * Local Storage Management
 * For MVP, uses localStorage. In production, use Supabase
 */

import { calculateBlockState, hashBlockData } from './block-logic';

export interface User {
  id: string; // nostr pubkey
  username: string;
  nostr_pubkey: string;
  public_profile: boolean;
  created_at: string;
}

export interface Goal {
  id: string;
  name: string;
  weight: number;
  order: number;
}

export interface Deterrent {
  id: string;
  name: string;
  weight: number;
  order: number;
}

export interface BlockTemplate {
  id: string;
  user_id: string;
  name: string;
  description: string;
  goals: Goal[];
  deterrents: Deterrent[];
  created_at: string;
}

export interface Block {
  id: string;
  user_id: string;
  template_id: string;
  date: string; // YYYY-MM-DD
  completed_goals: string[];
  occurred_deterrents: string[];
  fill_percentage: number;
  is_full: boolean;
  state: 'full' | 'partial' | 'empty';
  hash: string;
  nostr_event_id?: string;
  created_at: string;
}

const STORAGE_PREFIX = 'bol_'; // Blockchain of Life

// ============ User Management ============

export function getCurrentUser(): User | null {
  const user = localStorage.getItem(STORAGE_PREFIX + 'current_user');
  return user ? JSON.parse(user) : null;
}

export function setCurrentUser(user: User): void {
  localStorage.setItem(STORAGE_PREFIX + 'current_user', JSON.stringify(user));
}

export function createUser(nostr_pubkey: string, username: string): User {
  const user: User = {
    id: nostr_pubkey,
    username,
    nostr_pubkey,
    public_profile: false,
    created_at: new Date().toISOString()
  };
  setCurrentUser(user);
  
  // Store user in users list
  const users = getAllUsers();
  if (!users.find(u => u.id === nostr_pubkey)) {
    users.push(user);
    localStorage.setItem(STORAGE_PREFIX + 'users', JSON.stringify(users));
  }
  
  return user;
}

export function getAllUsers(): User[] {
  const users = localStorage.getItem(STORAGE_PREFIX + 'users');
  return users ? JSON.parse(users) : [];
}

export function logout(): void {
  localStorage.removeItem(STORAGE_PREFIX + 'current_user');
}

// ============ Block Template Management ============

export function createBlockTemplate(
  user_id: string,
  name: string,
  description: string,
  goals: Goal[],
  deterrents: Deterrent[]
): BlockTemplate {
  const template: BlockTemplate = {
    id: Math.random().toString(36).substring(7),
    user_id,
    name,
    description,
    goals,
    deterrents,
    created_at: new Date().toISOString()
  };

  const templates = getUserTemplates(user_id);
  templates.push(template);
  localStorage.setItem(
    STORAGE_PREFIX + `templates_${user_id}`,
    JSON.stringify(templates)
  );

  return template;
}

export function getUserTemplates(user_id: string): BlockTemplate[] {
  const templates = localStorage.getItem(STORAGE_PREFIX + `templates_${user_id}`);
  return templates ? JSON.parse(templates) : [];
}

export function getTemplate(user_id: string, template_id: string): BlockTemplate | null {
  const templates = getUserTemplates(user_id);
  return templates.find(t => t.id === template_id) || null;
}

export function updateTemplate(template: BlockTemplate): void {
  const templates = getUserTemplates(template.user_id);
  const index = templates.findIndex(t => t.id === template.id);
  if (index !== -1) {
    templates[index] = template;
    localStorage.setItem(
      STORAGE_PREFIX + `templates_${template.user_id}`,
      JSON.stringify(templates)
    );
  }
}

// ============ Block Management (Immutable Ledger) ============

export function createBlock(
  user_id: string,
  template_id: string,
  date: string,
  completed_goals: string[],
  occurred_deterrents: string[]
): Block {
  const template = getTemplate(user_id, template_id);
  if (!template) {
    throw new Error('Template not found');
  }

  // Calculate block state
  const blockState = calculateBlockState({
    completed_goals,
    occurred_deterrents,
    goals: template.goals,
    deterrents: template.deterrents
  });

  // Hash the block data
  const blockData = {
    user_id,
    template_id,
    date,
    completed_goals,
    occurred_deterrents
  };
  const hash = hashBlockData(blockData);

  const block: Block = {
    id: Math.random().toString(36).substring(7),
    user_id,
    template_id,
    date,
    completed_goals,
    occurred_deterrents,
    fill_percentage: blockState.fill_percentage,
    is_full: blockState.is_full,
    state: blockState.state,
    hash,
    created_at: new Date().toISOString()
  };

  // Save to blockchain (immutable append)
  const blockchain = getUserBlockchain(user_id);
  blockchain.push(block);
  localStorage.setItem(
    STORAGE_PREFIX + `blockchain_${user_id}`,
    JSON.stringify(blockchain)
  );

  return block;
}

export function getUserBlockchain(user_id: string): Block[] {
  const blockchain = localStorage.getItem(STORAGE_PREFIX + `blockchain_${user_id}`);
  return blockchain ? JSON.parse(blockchain) : [];
}

export function getBlockForDate(user_id: string, date: string): Block | null {
  const blockchain = getUserBlockchain(user_id);
  return blockchain.find(b => b.date === date) || null;
}

export function updateBlock(user_id: string, block: Block): void {
  // In a true blockchain, blocks are immutable
  // But for MVP, allow updates within same day
  const blockchain = getUserBlockchain(user_id);
  const index = blockchain.findIndex(
    b => b.id === block.id && b.date === block.date
  );
  
  if (index !== -1) {
    blockchain[index] = block;
    localStorage.setItem(
      STORAGE_PREFIX + `blockchain_${user_id}`,
      JSON.stringify(blockchain)
    );
  }
}

// ============ Analytics ============

export function getBlockchainStats(user_id: string) {
  const blockchain = getUserBlockchain(user_id);
  
  const total_blocks = blockchain.length;
  const full_blocks = blockchain.filter(b => b.is_full).length;
  const partial_blocks = blockchain.filter(b => b.state === 'partial').length;
  const empty_blocks = blockchain.filter(b => b.state === 'empty').length;
  
  const avg_fill = blockchain.length > 0
    ? Math.round(
        blockchain.reduce((sum, b) => sum + b.fill_percentage, 0) / blockchain.length
      )
    : 0;

  // Calculate current streak (consecutive full blocks from most recent)
  let streak = 0;
  const sorted = [...blockchain].reverse();
  for (const block of sorted) {
    if (block.is_full) {
      streak++;
    } else {
      break;
    }
  }

  return {
    total_blocks,
    full_blocks,
    partial_blocks,
    empty_blocks,
    full_percentage: total_blocks > 0 ? Math.round((full_blocks / total_blocks) * 100) : 0,
    avg_fill,
    current_streak: streak,
    longest_streak: streak // TODO: calculate properly
  };
}

export function getMonthBlockchainStats(user_id: string, month: string) {
  // month format: YYYY-MM
  const blockchain = getUserBlockchain(user_id);
  const monthBlocks = blockchain.filter(b => b.date.startsWith(month));
  
  return {
    month,
    total: monthBlocks.length,
    full: monthBlocks.filter(b => b.is_full).length,
    blocks: monthBlocks
  };
}
