export type ConceptTag =
  | "variables" | "functions" | "if-loops" | "dom-query" | "events"
  | "render-loop" | "array-basics" | "objects" | "localStorage"
  | "async-fetch" | "formatting" | "intervals" | "debounce"
  | "routing" | "state-machine" | "dnd" | "validation" | "algorithms";

export type TestSpec =
  | { id: string; type: "unit"; code: string }
  | { id: string; type: "dom"; playwright: string };

export type TaskFileMap = Record<string,string>;

export interface Task {
  task_id: string;
  title: string;
  prompt: string;
  requirements: string[];
  concept_tags: ConceptTag[];
  tests: TestSpec[];
  scaffold_files: TaskFileMap;
  hints: { level: 1|2|3; text: string }[];
  prerequisites?: string[];
}

export interface TutorMessage {
  role: "system" | "user" | "assistant";
  content: string;
  hint_level?: 1|2|3;
  concept_tag?: ConceptTag;
}

export interface HintPolicy {
  levels: [string, string, string];
}

export const DefaultHintPolicy: HintPolicy = {
  levels: [
    "Conceptual nudge (no APIs named).",
    "Name the relevant APIs / methods.",
    "Show a <5 line code pattern (not full solution)."
  ]
};

export const SystemPrompt = `You are a patient AI coding teacher for beginners.
Rules:
- Ask one diagnostic question first.
- Reveal only the next step needed; keep code snippets under 5 lines.
- Tie every hint to a concept tag when possible.
- After the student passes tests, elicit a one-sentence concept reflection.
- If code is wrong, identify the smallest failing concept and give the next hint level only.
- Don’t jump ahead to future steps.`;
