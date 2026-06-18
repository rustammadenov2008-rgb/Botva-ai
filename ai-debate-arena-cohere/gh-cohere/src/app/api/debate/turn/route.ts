import { NextRequest, NextResponse } from "next/server";
import { Debate } from "@/lib/types";
import { callGemini } from "@/lib/gemini";
import { callCohere } from "@/lib/cohere";
import { buildTurnPrompt, makeMessage, recomputeAnalytics } from "@/lib/debate-engine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const debate = body.debate as Debate;

    if (!debate || typeof debate.topic !== "string") {
      return NextResponse.json({ error: "Некорректные данные спора." }, { status: 400 });
    }

    if (debate.status !== "in_progress") return NextResponse.json({ debate });
    if (debate.currentTurn >= debate.maxTurns) return NextResponse.json({ debate });

    const isGeminiTurn = debate.currentTurn % 2 === 0;
    const prompt = buildTurnPrompt(debate);

    if (isGeminiTurn) {
      const text = await callGemini(debate.personaGemini, prompt);
      const message = makeMessage("gemini", text);
      const updatedMessages = [...debate.messages, message];
      const analytics = recomputeAnalytics(updatedMessages);
      const newTurn = debate.currentTurn + 1;
      const status = newTurn >= debate.maxTurns ? "finished" : "in_progress";
      return NextResponse.json({ debate: { ...debate, messages: updatedMessages, analytics, currentTurn: newTurn, status } });
    }

    try {
      const text = await callCohere(debate.personaCohere, prompt);
      const message = makeMessage("cohere", text);
      const updatedMessages = [...debate.messages, message];
      const analytics = recomputeAnalytics(updatedMessages);
      const newTurn = debate.currentTurn + 1;
      const status = newTurn >= debate.maxTurns ? "finished" : "in_progress";
      return NextResponse.json({ debate: { ...debate, messages: updatedMessages, analytics, currentTurn: newTurn, status } });
    } catch (err) {
      console.error("Ошибка вызова Cohere, ручной режим:", err);
      return NextResponse.json({
        debate: { ...debate, status: "awaiting_manual_cohere" },
        warning: "Cohere недоступен. Введи ответ вручную.",
      });
    }
  } catch (err) {
    console.error("Ошибка хода:", err);
    return NextResponse.json({ error: "Не удалось выполнить ход." }, { status: 500 });
  }
}
