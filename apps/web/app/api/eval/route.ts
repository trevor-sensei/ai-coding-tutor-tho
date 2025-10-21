import { NextRequest, NextResponse } from "next/server";
import type { Task } from "@aict/core";

// SCaffold: server-side evaluator placeholder.
// In production, run Jest/Vitest/Playwright in a sandbox and map results.
export async function POST(req: NextRequest) {
  const { task, code } = await req.json() as { task: Task, code: string };
  // naive "pass" if code contains some tokens from requirements/tests
  const tokens = (task.tests ?? []).map(t => t.type === "unit" ? (t as any).code : (t as any).playwright).join(" ");
  const passed = tokens && tokens.split(/\W+/).filter(Boolean).slice(0,5).every(t => code.includes(t));
  const body = {
    passed,
    passedIds: passed ? (task.tests ?? []).map(t=>t.id) : [],
    failedIds: passed ? [] : (task.tests ?? []).map(t=>t.id),
    messages: {}
  };
  return NextResponse.json(body);
}
