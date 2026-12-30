import type { VoiceTurn } from "./voiceInterviewService";

// Transcription can finish after the interviewer has already responded.
// Reserve a slot on speech start and replace partial text by item ID.
export class LiveTurns {
  private items = new Map<string, VoiceTurn & { done: boolean }>();

  update(id: string, role: VoiceTurn["role"], text: string, done: boolean) {
    const previous = this.items.get(id);
    if (previous?.done) return;
    this.items.set(id, { role, text: done ? text.trim() : (previous?.text ?? "") + text, done });
  }

  get completed(): VoiceTurn[] {
    return [...this.items.values()].filter(t => t.done && t.text).map(({ role, text }) => ({ role, text }));
  }

  pending(role: VoiceTurn["role"]) {
    return [...this.items.values()].filter(t => !t.done && t.role === role)
      .map(t => t.text).join(" ").trim();
  }

  get waiting() {
    return [...this.items.values()].some(t => t.role === "candidate" && !t.done);
  }
}

export function candidateAnswer(turns: VoiceTurn[], draft: string) {
  const conversation: VoiceTurn[] = [...turns];
  if (draft.trim()) conversation.push({ role: "candidate", text: draft.trim() });
  const transcript = conversation.filter(t => t.role === "candidate").map(t => t.text.trim()).filter(Boolean).join("\n");
  return { conversation, transcript };
}
