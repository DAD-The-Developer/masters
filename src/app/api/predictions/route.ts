import { NextRequest, NextResponse } from "next/server";
import { savePrediction, getAllPredictions, isRedisConfigured } from "@/lib/kv";

export async function GET() {
  if (!isRedisConfigured()) {
    return NextResponse.json({ predictions: [], configured: false });
  }

  const predictions = await getAllPredictions();
  return NextResponse.json({ predictions, configured: true });
}

export async function POST(request: NextRequest) {
  if (!isRedisConfigured()) {
    return NextResponse.json(
      { error: "Predictions storage is not configured. Add Upstash Redis to enable this feature." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { name, picks } = body;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  if (!Array.isArray(picks) || picks.length !== 10) {
    return NextResponse.json(
      { error: "Exactly 10 picks are required" },
      { status: 400 }
    );
  }

  const cleanName = name.trim().slice(0, 50);
  const cleanPicks = picks.map((p: string) => String(p).trim().slice(0, 100));

  const prediction = await savePrediction(cleanName, cleanPicks);
  if (!prediction) {
    return NextResponse.json(
      { error: "Failed to save prediction" },
      { status: 500 }
    );
  }

  return NextResponse.json({ prediction }, { status: 201 });
}
