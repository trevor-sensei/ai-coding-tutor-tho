import { NextRequest, NextResponse } from "next/server";
import { SystemPrompt, Task, TutorMessage } from "@aict/core";

// Placeholder LLM call. Replace with your provider’s SDK fetch here.
async function llm(messages: TutorMessage[]): Promise<string> {
  // For now, return a deterministic next-hint-like reply.
  const lastUser = messages.filter(m=>m.role==='user').pop();
  return (lastUser?.content?.includes("solution"))
    ? "I can reveal up to 5 lines. Which part are you most stuck on?"
    : "Consider the underlying concept: what data structure or API maps to your need?";
}

export async function POST(req: NextRequest) {
  const { task, dialog, failingTests, hintLevel } = await req.json() as {
    task: Task,
    dialog: TutorMessage[],
    failingTests: string[],
    hintLevel: 1|2|3
  };
  const content = await llm(dialog);
  // If hintLevel is 3 and task has a level-3 hint, prefer it.
  const canned = task.hints.find(h => h.level === hintLevel)?.text;
  return NextResponse.json({ message: canned ?? content, hintLevel });
}
