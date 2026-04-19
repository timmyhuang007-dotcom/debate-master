import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import type { ArenaArgument, ArenaArgumentSide } from "@/lib/data/types";
import { generateOpponentArgument } from "@/lib/llm/debate-opponent";

export const runtime = "nodejs";

type JsonBody = {
  resolution?: unknown;
  userSide?: unknown;
  arguments?: unknown;
  model?: unknown;
};

function isValidSide(s: unknown): s is ArenaArgumentSide {
  return s === "pro" || s === "con";
}

function isValidArgument(a: unknown): a is ArenaArgument {
  if (!a || typeof a !== "object") return false;
  const o = a as Record<string, unknown>;
  return typeof o.id === "string" && isValidSide(o.side) && typeof o.body === "string";
}

export async function POST(req: Request) {
  let json: JsonBody;
  try {
    json = (await req.json()) as JsonBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const resolution = typeof json.resolution === "string" ? json.resolution.trim() : "";
  if (!resolution) {
    return NextResponse.json({ error: "resolution is required" }, { status: 400 });
  }

  if (!isValidSide(json.userSide)) {
    return NextResponse.json({ error: "userSide must be \"pro\" or \"con\"" }, { status: 400 });
  }

  if (!Array.isArray(json.arguments) || json.arguments.length === 0 || !json.arguments.every(isValidArgument)) {
    return NextResponse.json(
      { error: "arguments must be a non-empty array of { id, side, body }" },
      { status: 400 },
    );
  }

  const args = json.arguments;
  const requestedModel =
    json.model === null || json.model === undefined
      ? undefined
      : typeof json.model === "string"
        ? json.model
        : undefined;
  if (json.model != null && requestedModel === undefined) {
    return NextResponse.json({ error: "model must be a string when provided" }, { status: 400 });
  }

  try {
    const { body, model } = await generateOpponentArgument({
      resolution,
      userSide: json.userSide,
      arguments: args,
      requestedModel,
    });
    const opponentSide: ArenaArgumentSide = json.userSide === "pro" ? "con" : "pro";
    return NextResponse.json({
      argument: {
        id: randomUUID(),
        side: opponentSide,
        body,
      },
      model,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    if (message.includes("OPENROUTER_API_KEY")) {
      return NextResponse.json({ error: "LLM is not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
