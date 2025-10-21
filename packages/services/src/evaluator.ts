import type { Task } from "@aict/core";

// Tiny in-browser evaluator proxy. In production, move to server and run Jest/Playwright.
export interface EvalResult {
  passed: boolean;
  passedIds: string[];
  failedIds: string[];
  messages: Record<string,string>;
}

export function naiveEvaluate(task: Task, userCode: string): EvalResult {
  const result: EvalResult = { passed: true, passedIds: [], failedIds: [], messages: {} };
  // Extremely naive evaluator: look for certain tokens in code to emulate tests.
  for (const t of task.tests) {
    if (t.type === "unit") {
      // consider a unit test "passed" if referenced identifiers appear.
      const need = (t.code.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) || []).slice(0, 2);
      const ok = need.every(id => userCode.includes(id));
      if (ok) result.passedIds.push(t.id); else {
        result.failedIds.push(t.id);
        result.messages[t.id] = "Unit check could not find required identifiers.";
        result.passed = false;
      }
    } else {
      // DOM 'playwright' tests → check presence of simple actions
      const ok = /click|locator|#|\./.test(t.playwright);
      if (ok) result.passedIds.push(t.id); else {
        result.failedIds.push(t.id);
        result.messages[t.id] = "DOM check failed.";
        result.passed = false;
      }
    }
  }
  return result;
}
