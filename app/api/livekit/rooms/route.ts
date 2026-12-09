import { RoomServiceClient } from "livekit-server-sdk";
import { NextResponse } from "next/server";
import { profiles } from "@/lib/data";
import { getLiveKitConfig } from "@/lib/livekit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const config = getLiveKitConfig();
  if (!config) return NextResponse.json({ configured: false, rooms: [] });
  try {
    const service = new RoomServiceClient(config.serviceUrl, config.apiKey, config.apiSecret);
    const activeRooms = await service.listRooms(profiles.map((profile) => `creator-${profile.slug}`));
    const rooms = activeRooms.map((room) => ({
      slug: room.name.replace(/^creator-/, ""),
      viewers: Math.max(0, room.numParticipants - 1),
    }));
    return NextResponse.json({ configured: true, rooms }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ configured: true, rooms: [], error: "Room status is temporarily unavailable." }, { status: 502 });
  }
}
