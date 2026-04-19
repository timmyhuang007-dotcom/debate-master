import type { ArenaArgument, ArenaArgumentSide } from "@/lib/data/types";
import { getOpenRouterOrThrow } from "@/lib/openrouter/client";
import { resolveModelId } from "./models";

function formatTranscript(args: ArenaArgument[]): string {
  return args.map((a) => `${a.side === "pro" ? "Pro" : "Con"}: ${a.body}`).join("\n\n");
}

function assistantText(content: string | unknown[] | null | undefined): string {
  if (content == null) return "";
  if (typeof content === "string") return content.trim();
  return "";
}

export async function generateOpponentArgument(input: {
  resolution: string;
  userSide: ArenaArgumentSide;
  arguments: ArenaArgument[];
  requestedModel?: string | null;
}): Promise<{ body: string; model: string }> {
  if (input.arguments.length === 0) {
    throw new Error("arguments must include at least one exchange");
  }
  const last = input.arguments[input.arguments.length - 1];
  if (last.side !== input.userSide) {
    throw new Error("Last argument must be from the user debater");
  }

  const opponentSide: ArenaArgumentSide = input.userSide === "pro" ? "con" : "pro";
  const model = resolveModelId("debate", input.requestedModel);

  const system = `You are a skilled competitive debater in a formal debate.

Resolution: ${input.resolution}

You are arguing for the ${opponentSide === "pro" ? "Pro" : "Con"} side. The human debater is on the ${input.userSide === "pro" ? "Pro" : "Con"} side.

Rules:
- Stay on topic and use clear reasoning; be concise (about one short paragraph).
- Respond to the latest exchange; do not repeat earlier points verbatim.
- Output only your argument text — no role labels, no markdown fences, no preface.`;

  const user = `Debate transcript so far:

${formatTranscript(input.arguments)}

Write your next ${opponentSide === "pro" ? "Pro" : "Con"} argument.`;

  const client = getOpenRouterOrThrow();
  const result = await client.chat.send({
    chatRequest: {
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.7,
      maxCompletionTokens: 1024,
      stream: false,
    },
  });

  if ("choices" in result && Array.isArray(result.choices) && result.choices[0]?.message) {
    const raw = result.choices[0].message.content;
    const body = assistantText(raw as string);
    if (!body) {
      throw new Error("Empty response from model");
    }
    return { body, model };
  }

  throw new Error("Unexpected response from language model");
}
