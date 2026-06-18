export type Speaker = "gemini" | "cohere";

export interface DebateMessage {
  speaker: Speaker;
  text: string;
  wordCount: number;
  agreementHits: number;
}

export interface DebateAnalytics {
  wordsGemini: number;
  wordsCohere: number;
  agreementsGemini: number;
  agreementsCohere: number;
}

export type DebateStatus = "in_progress" | "awaiting_manual_cohere" | "finished";

export interface Debate {
  topic: string;
  personaGemini: string;
  personaCohere: string;
  totalRounds: number;
  currentTurn: number;
  maxTurns: number;
  status: DebateStatus;
  messages: DebateMessage[];
  analytics: DebateAnalytics;
}

export function emptyAnalytics(): DebateAnalytics {
  return {
    wordsGemini: 0,
    wordsCohere: 0,
    agreementsGemini: 0,
    agreementsCohere: 0,
  };
}
