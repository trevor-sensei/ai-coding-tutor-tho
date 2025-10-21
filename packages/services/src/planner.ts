import type { Task } from "@aict/core";

export interface StudentProfile {
  mastered: Set<string>;
}

export function pickNextTask(tasks: Task[], profile: StudentProfile): Task | null {
  // Very naive: pick the first task whose prerequisites are mastered (or none).
  for (const t of tasks) {
    const pre = t.prerequisites ?? [];
    if (pre.every(p => profile.mastered.has(p))) return t;
  }
  return null;
}

export function updateMastery(curr: number, success: boolean): number {
  // Tiny Elo-like bump
  const K = 32;
  const expected = 0.5; // target midline
  const score = success ? 1 : 0;
  return Math.max(600, Math.min(1800, Math.round(curr + K*(score-expected))));
}
