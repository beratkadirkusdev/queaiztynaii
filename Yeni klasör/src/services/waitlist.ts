import type { ArchetypeId } from '../config/archetypes';

export type UsageProfile = 'engineering' | 'design3d' | 'research' | 'writing';
export type TargetOS = 'windows' | 'macos' | 'linux';

export interface WaitlistPayload {
  email: string;
  profile: UsageProfile;
  os: TargetOS;
  preferredArchetype: ArchetypeId;
  language: 'tr' | 'en';
}

export interface WaitlistEntry extends WaitlistPayload {
  createdAt: string;
}

export type WaitlistResult =
  | { status: 'success'; mode: 'remote' | 'local' }
  | { status: 'duplicate' }
  | { status: 'error'; message: string };

const STORAGE_KEY = 'quee_quezityn_waitlist_v1';

function readLocalEntries(): WaitlistEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WaitlistEntry[]) : [];
  } catch {
    return [];
  }
}

function writeLocalEntry(entry: WaitlistEntry): void {
  try {
    const entries = readLocalEntries();
    entries.push(entry);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export async function submitWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  const normalizedEmail = payload.email.trim().toLowerCase();
  const existing = readLocalEntries();

  if (existing.some((item) => item.email.toLowerCase() === normalizedEmail)) {
    return { status: 'duplicate' };
  }

  const entry: WaitlistEntry = {
    ...payload,
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  };

  const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined;

  if (endpoint && endpoint.trim().length > 0) {
    try {
      const response = await fetch(endpoint.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });

      if (response.status === 409) {
        writeLocalEntry(entry);
        return { status: 'duplicate' };
      }

      if (!response.ok) {
        return {
          status: 'error',
          message: `HTTP ${response.status}`,
        };
      }

      writeLocalEntry(entry);
      return { status: 'success', mode: 'remote' };
    } catch (err) {
      return {
        status: 'error',
        message: err instanceof Error ? err.message : 'Network error',
      };
    }
  }

  // Standalone static early-access preview persistence
  writeLocalEntry(entry);
  return { status: 'success', mode: 'local' };
}
