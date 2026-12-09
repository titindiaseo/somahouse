import { randomUUID } from "node:crypto";
import { AccessToken, RoomServiceClient } from "livekit-server-sdk";
import { NextResponse } from "next/server";
import { profiles } from "@/lib/data";
import { creatorKeyIsValid, getLiveKitConfig } from "@/lib/livekit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const config = getLiveKitConfig();
  if (!config) return NextResponse.json({ error: "Live video is not configured yet." }, { status: 503 });

  let payload: { slug?: unknown; role?: unknown; credential?: unknown };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const slug = typeof payload.slug === "string" ? payload.slug : "";
  const role = payload.role;
  const creator = profiles.find((profile) => profile.slug === slug);
  if (!creator || (role !== "host" && role !== "viewer")) {
    return NextResponse.json({ error: "This room could not be found." }, { status: 404 });
  }

  if (role === "host" && !creatorKeyIsValid(slug, payload.credential)) {
    return NextResponse.json({ error: "The creator key is incorrect." }, { status: 401 });
  }

  const roomName = `creator-${slug}`;
  if (role === "viewer") {
    try {
      const service = new RoomServiceClient(config.serviceUrl, config.apiKey, config.apiSecret);
      const [room] = await service.listRooms([roomName]);
      if (!room || room.numParticipants < 1) {
        return NextResponse.json({ error: "This creator is not live right now." }, { status: 409 });
      }
    } catch {
      return NextResponse.json({ error: "Could not check room availability." }, { status: 502 });
    }
  }

  const identity = role === "host" ? `creator-${slug}` : `viewer-${randomUUID()}`;
  const token = new AccessToken(config.apiKey, config.apiSecret, {
    identity,
    name: role === "host" ? creator.name : "CamSession viewer",
    ttl: "1h",
  });
  token.addGrant({
    roomJoin: true,
    room: roomName,
    canPublish: role === "host",
    canSubscribe: true,
    canPublishData: true,
  });

  return NextResponse.json({ token: await token.toJwt(), url: config.url, role });
}
