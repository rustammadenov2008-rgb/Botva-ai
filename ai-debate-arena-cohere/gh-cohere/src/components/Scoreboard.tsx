import { DebateAnalytics } from "@/lib/types";

interface ScoreboardProps {
  analytics: DebateAnalytics;
}

export function Scoreboard({ analytics }: ScoreboardProps) {
  const total = analytics.wordsGemini + analytics.wordsCohere || 1;
  const geminiShare = Math.round((analytics.wordsGemini / total) * 100);
  const cohereShare = 100 - geminiShare;

  return (
    <div className="border border-line rounded-2xl bg-panel p-5">
      <p className="text-[11px] uppercase tracking-[0.18em] text-text-dim font-mono mb-4">Табло</p>
      <div className="space-y-4">
        <Stat label="Слов сказано" geminiValue={analytics.wordsGemini} cohereValue={analytics.wordsCohere} />
        <Stat label="Признаков согласия" geminiValue={analytics.agreementsGemini} cohereValue={analytics.agreementsCohere} />
        <div className="pt-2">
          <div className="flex justify-between text-[11px] font-mono text-text-dim mb-1.5">
            <span>Gemini {geminiShare}%</span>
            <span>Cohere {cohereShare}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden bg-panel-raised flex">
            <div className="bg-gemini h-full transition-all duration-500" style={{ width: geminiShare + "%" }} />
            <div className="bg-cohere h-full transition-all duration-500" style={{ width: cohereShare + "%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, geminiValue, cohereValue }: { label: string; geminiValue: number; cohereValue: number }) {
  return (
    <div>
      <p className="text-xs text-text-dim mb-1.5">{label}</p>
      <div className="grid grid-cols-2 gap-3">
        <span className="font-display text-xl font-bold text-gemini">{geminiValue}</span>
        <span className="font-display text-xl font-bold text-cohere text-right">{cohereValue}</span>
      </div>
    </div>
  );
}
