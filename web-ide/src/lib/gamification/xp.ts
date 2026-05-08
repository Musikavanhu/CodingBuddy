/**
 * XP Gamification Engine.
 * Deterministic XP calculation based on Octalysis Framework principles:
 *  - Core Drive 2: Development & Accomplishment (base XP)
 *  - Core Drive 6: Scarcity & Impatience (first-attempt bonus)
 *  - Core Drive 4: Ownership (clean code bonus)
 */
import { Mission } from '@/lib/curriculum/missions';

export interface XPResult {
  base: number;
  noViolationsBonus: number;
  firstAttemptBonus: number;
  total: number;
  breakdown: string[];
}

/**
 * Calculate XP awarded for completing a mission.
 * @param mission The mission that was completed.
 * @param hasLinterViolations Whether the code had active linter warnings at submission.
 * @param isFirstAttempt Whether this is the user's first submission for this mission.
 */
export function calculateXP(
  mission: Mission,
  hasLinterViolations: boolean,
  isFirstAttempt: boolean
): XPResult {
  const base = mission.xpReward;
  const noViolationsBonus = hasLinterViolations ? 0 : Math.round(base * 0.5);
  const firstAttemptBonus = isFirstAttempt ? 25 : 0;
  const total = base + noViolationsBonus + firstAttemptBonus;

  const breakdown: string[] = [
    `+${base} XP  Mission Complete`,
    noViolationsBonus > 0
      ? `+${noViolationsBonus} XP  Clean Code Bonus (no NASA violations)`
      : `+0 XP   Code Violations Detected`,
    firstAttemptBonus > 0
      ? `+${firstAttemptBonus} XP  First-Attempt Bonus`
      : `+0 XP   Retry Detected`,
  ];

  return { base, noViolationsBonus, firstAttemptBonus, total, breakdown };
}

/**
 * Get the engineer rank title based on total XP.
 */
export function getRank(xp: number): { title: string; color: string } {
  if (xp >= 2000) return { title: 'SYSTEMS ARCHITECT', color: '#f59e0b' };
  if (xp >= 1200) return { title: 'FLIGHT ENGINEER', color: '#a855f7' };
  if (xp >= 700)  return { title: 'SOFTWARE ENGINEER', color: '#3b82f6' };
  if (xp >= 350)  return { title: 'SPECIALIST', color: '#22c55e' };
  if (xp >= 150)  return { title: 'JOURNEYMAN', color: '#6b7280' };
  if (xp >= 50)   return { title: 'APPRENTICE', color: '#9ca3af' };
  return { title: 'CADET', color: '#71717a' };
}

/**
 * Get the XP threshold for the next rank.
 */
export function getNextRankThreshold(xp: number): number {
  if (xp < 50)   return 50;
  if (xp < 150)  return 150;
  if (xp < 350)  return 350;
  if (xp < 700)  return 700;
  if (xp < 1200) return 1200;
  if (xp < 2000) return 2000;
  return 2000;
}
