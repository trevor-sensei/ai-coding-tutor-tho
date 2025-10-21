import { SystemPrompt, Task, TutorMessage } from "@aict/core";

// Stub: Inject your model call here; wire in your provider of choice.
export async function tutorRespond(
  task: Task,
  dialog: TutorMessage[],
  failingTests: string[]
): Promise<TutorMessage> {
  // For the starter, implement a very dumb "progressive hint" behavior:
  // - If user asks for help, escalate hint level from 1→2→3 per turn.
  const last = dialog[dialog.length-1];
  const hintCount = dialog.filter(m => m.role === "assistant").length;
  const level = Math.min(1 + hintCount, 3) as 1|2|3;
  const hint = task.hints.find(h => h.level === level);
  return {
    role: "assistant",
    content: hint ? hint.text : "Try to restate the problem in your own words.",
    hint_level: level
  };
}
