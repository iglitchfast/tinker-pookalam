import { PookalamEntry, AwardPosition } from '../types';
import { api } from './api';

export async function getStoredPookalams(): Promise<PookalamEntry[]> {
  return api.getPookalams();
}

export async function savePookalams(pookalams: PookalamEntry[]): Promise<PookalamEntry[]> {
  return api.savePookalams(pookalams);
}

export async function resetToDefaults(): Promise<PookalamEntry[]> {
  return api.resetToDefaults();
}

export async function likePookalam(id: string): Promise<PookalamEntry[]> {
  return api.like(id);
}

export async function viewPookalam(id: string): Promise<void> {
  await api.view(id);
}

export async function checkAdminAuth(): Promise<boolean> {
  return api.checkAdminAuth();
}

export async function loginAdmin(passcode: string): Promise<{ ok: boolean; error?: string }> {
  try {
    await api.login(passcode);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Login failed.' };
  }
}

export async function logoutAdmin(): Promise<void> {
  await api.logout();
}

export async function changeAdminPasscode(
  currentPasscode: string,
  newPasscode: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    await api.changePasscode(currentPasscode, newPasscode);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Could not change passcode.' };
  }
}

// Pure client-side helper — unchanged from the original implementation.
// Recomputes the array so at most one entry holds a given award position,
// then the caller passes the result to savePookalams() as before.
export function designatePosition(
  pookalams: PookalamEntry[],
  targetId: string,
  newPosition: AwardPosition
): PookalamEntry[] {
  return pookalams.map(item => {
    if (item.id === targetId) {
      return { ...item, position: newPosition };
    }
    if (newPosition !== 'none' && newPosition !== 'jury_special' && item.position === newPosition) {
      return { ...item, position: 'none' };
    }
    return item;
  });
}
