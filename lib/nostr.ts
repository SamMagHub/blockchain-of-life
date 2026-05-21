/**
 * Nostr Integration
 * Uses NIP-07 for browser extension auth
 */

export interface NostrWindow extends Window {
  nostr?: {
    getPublicKey(): Promise<string>;
    signEvent(event: NostrEvent): Promise<NostrEvent>;
    getRelays?(): Promise<Record<string, { read: boolean; write: boolean }>>;
    nip04?: {
      encrypt(pubkey: string, plaintext: string): Promise<string>;
      decrypt(pubkey: string, ciphertext: string): Promise<string>;
    };
  };
}

export interface NostrEvent {
  content: string;
  created_at: number;
  kind: number;
  pubkey?: string;
  sig?: string;
  tags: string[][];
  id?: string;
}

/**
 * Check if Nostr extension is available
 */
export async function hasNostr(): Promise<boolean> {
  const win = window as NostrWindow;
  return !!win.nostr;
}

/**
 * Get user's public key from Nostr extension
 */
export async function getNostrPublicKey(): Promise<string> {
  const win = window as NostrWindow;
  if (!win.nostr) {
    throw new Error('Nostr extension not found. Install a Nostr extension like Alby or Nos2x.');
  }
  return await win.nostr.getPublicKey();
}

/**
 * Sign a Nostr event with the extension
 */
export async function signNostrEvent(event: NostrEvent): Promise<NostrEvent> {
  const win = window as NostrWindow;
  if (!win.nostr) {
    throw new Error('Nostr extension not found');
  }
  return await win.nostr.signEvent(event);
}

/**
 * Create a Nostr event for a completed block
 * Kind 1 = short text note
 */
export function createBlockEvent(
  pubkey: string,
  blockData: {
    date: string;
    state: 'full' | 'partial' | 'empty';
    fill_percentage: number;
    template_name: string;
  }
): NostrEvent {
  const content = `🧱 Blockchain of Life Update\n\nDate: ${blockData.date}\nState: ${blockData.state.toUpperCase()}\nFill: ${blockData.fill_percentage}%\nTemplate: ${blockData.template_name}\n\n#blockchainoflife #nostr`;

  return {
    kind: 1, // Text note
    pubkey,
    created_at: Math.floor(Date.now() / 1000),
    content,
    tags: [
      ['t', 'blockchainoflife'],
      ['t', 'bitcoin'],
      ['t', 'selfimprovement']
    ]
  };
}

/**
 * Publish event to Nostr relays
 * (Note: In production, use nostr-tools)
 */
export async function publishToNostr(event: NostrEvent): Promise<string> {
  try {
    const signedEvent = await signNostrEvent(event);
    // In production, publish to relays via nostr-tools
    console.log('Event would be published:', signedEvent);
    return signedEvent.id || 'mock-id';
  } catch (error) {
    console.error('Failed to publish to Nostr:', error);
    throw error;
  }
}
