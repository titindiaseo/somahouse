"use client";

import { Room, RoomEvent, Track, type Track as LiveTrack } from "livekit-client";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type ChatMessage = { id: string; name: string; text: string };
type RoomStatus = { configured: boolean; rooms: Array<{ slug: string; viewers: number }> };

export default function LiveRoom({ slug, name }: { slug: string; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<Room | null>(null);
  const [status, setStatus] = useState<RoomStatus | null>(null);
  const [connected, setConnected] = useState(false);
  const [role, setRole] = useState<"host" | "viewer" | null>(null);
  const [credential, setCredential] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatText, setChatText] = useState("");

  const refreshStatus = useCallback(async () => {
    try {
      const response = await fetch("/api/livekit/rooms", { cache: "no-store" });
      const nextStatus = await response.json() as RoomStatus;
      setStatus(nextStatus);
    } catch {
      setStatus({ configured: false, rooms: [] });
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
    const timer = window.setInterval(() => void refreshStatus(), 20_000);
    return () => window.clearInterval(timer);
  }, [refreshStatus]);

  const attachTrack = useCallback((track: LiveTrack) => {
    const stage = stageRef.current;
    if (!stage) return;
    const element = track.attach();
    element.classList.add(track.kind === Track.Kind.Video ? "live-room-video" : "live-room-audio");
    if (element instanceof HTMLVideoElement) {
      element.autoplay = true;
      element.playsInline = true;
    }
    stage.appendChild(element);
  }, []);

  const leaveRoom = useCallback(async () => {
    const room = roomRef.current;
    roomRef.current = null;
    if (room) await room.disconnect();
    if (stageRef.current) stageRef.current.replaceChildren();
    setConnected(false);
    setRole(null);
    setMessages([]);
    void refreshStatus();
  }, [refreshStatus]);

  useEffect(() => () => {
    const room = roomRef.current;
    roomRef.current = null;
    if (room) void room.disconnect();
  }, []);

  const connect = async (nextRole: "host" | "viewer") => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/livekit/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, role: nextRole, credential: nextRole === "host" ? credential : undefined }),
      });
      const payload = await response.json() as { token?: string; url?: string; error?: string };
      if (!response.ok || !payload.token || !payload.url) throw new Error(payload.error || "Could not join this room.");

      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;
      room.on(RoomEvent.TrackSubscribed, (track) => attachTrack(track));
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((element) => element.remove());
      });
      room.on(RoomEvent.DataReceived, (payloadBytes, participant) => {
        try {
          const message = JSON.parse(new TextDecoder().decode(payloadBytes)) as { text?: unknown };
          const text = message.text;
          if (typeof text === "string" && text.length <= 300) {
            setMessages((items) => [...items.slice(-49), { id: crypto.randomUUID(), name: participant?.name || "Viewer", text }]);
          }
        } catch {
          // Ignore data packets that are not CamSession chat messages.
        }
      });
      room.on(RoomEvent.Disconnected, () => {
        roomRef.current = null;
        if (stageRef.current) stageRef.current.replaceChildren();
        setConnected(false);
        setRole(null);
        void refreshStatus();
      });
      await room.connect(payload.url, payload.token);
      for (const participant of Array.from(room.remoteParticipants.values())) {
        for (const publication of Array.from(participant.trackPublications.values())) {
          if (publication.track) attachTrack(publication.track);
        }
      }
      if (nextRole === "host") {
        await room.localParticipant.setCameraEnabled(true);
        await room.localParticipant.setMicrophoneEnabled(true);
        for (const publication of Array.from(room.localParticipant.trackPublications.values())) {
          if (publication.track) attachTrack(publication.track);
        }
      }
      setCameraOn(true);
      setMicOn(true);
      setRole(nextRole);
      setConnected(true);
      setCredential("");
      void refreshStatus();
    } catch (caught) {
      const room = roomRef.current;
      roomRef.current = null;
      if (room) await room.disconnect();
      setError(caught instanceof Error ? caught.message : "Could not connect to this room.");
    } finally {
      setBusy(false);
    }
  };

  const sendChat = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = chatText.trim().slice(0, 300);
    const room = roomRef.current;
    if (!text || !room || !connected) return;
    try {
      await room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify({ text })), { reliable: true, topic: "chat" });
      setMessages((items) => [...items.slice(-49), { id: crypto.randomUUID(), name: role === "host" ? name : "You", text }]);
      setChatText("");
    } catch {
      setError("Your message could not be sent. Please try again.");
    }
  };

  const toggleCamera = async () => {
    const next = !cameraOn;
    const room = roomRef.current;
    const localVideo = room?.localParticipant.videoTrackPublications.values().next().value?.track;
    const publication = await room?.localParticipant.setCameraEnabled(next);
    setCameraOn(next);
    if (next && publication?.track) attachTrack(publication.track);
    if (!next && localVideo) localVideo.detach().forEach((element) => element.remove());
  };

  const toggleMic = async () => {
    const next = !micOn;
    await roomRef.current?.localParticipant.setMicrophoneEnabled(next);
    setMicOn(next);
  };

  const isLive = status?.rooms.some((room) => room.slug === slug) ?? false;
  const viewerCount = status?.rooms.find((room) => room.slug === slug)?.viewers ?? 0;

  return <section className="live-room-panel" aria-label={`${name} live room`}>
    <div className="live-room-heading"><div><div className="eyebrow">CAMSESSION LIVE ROOM</div><h2>{name}&apos;s room</h2></div><span className={isLive ? "live-pill is-live" : "live-pill"}><i/> {isLive ? `LIVE · ${viewerCount} watching` : "OFFLINE"}</span></div>
    <div className="live-room-layout">
      <div className="live-room-main">
        <div className={`live-room-stage${connected ? " is-connected" : ""}`} ref={stageRef}>
          {!connected && <div className="live-room-empty"><span className="live-room-camera">◉</span><strong>{status?.configured ? (isLive ? "This room is live" : "This room is waiting for its creator") : "Live video setup required"}</strong><p>{status?.configured ? (isLive ? "Join the room to watch the creator stream." : "The creator can start a broadcast with their private room key.") : "Connect a LiveKit Cloud project to enable live broadcasts."}</p></div>}
        </div>
        {error && <p className="live-room-error" role="alert">{error}</p>}
        {!connected ? <div className="live-room-actions">
          {isLive && <button className="btn" disabled={busy} onClick={() => void connect("viewer")}>{busy ? "Joining…" : "Watch live"} <span>↗</span></button>}
          {status?.configured && <form className="creator-start-form" onSubmit={(event) => { event.preventDefault(); void connect("host"); }}><label htmlFor={`creator-key-${slug}`}>Creator room key</label><div><input id={`creator-key-${slug}`} type="password" autoComplete="current-password" value={credential} onChange={(event) => setCredential(event.target.value)} placeholder="Enter your private key" required/><button className="btn" type="submit" disabled={busy}>{busy ? "Connecting…" : "Start your camera"}</button></div></form>}
        </div> : <div className="live-room-actions connected-controls">
          {role === "host" && <><button className="btn alt" onClick={() => void toggleCamera()}>{cameraOn ? "Turn camera off" : "Turn camera on"}</button><button className="btn alt" onClick={() => void toggleMic()}>{micOn ? "Mute microphone" : "Unmute microphone"}</button></>}
          <button className="btn" onClick={() => void leaveRoom()}>{role === "host" ? "End broadcast" : "Leave room"}</button>
        </div>}
      </div>
      <aside className="live-chat"><div className="live-chat-heading"><div><strong>Room chat</strong><small>{connected ? "Messages are visible to everyone in this room" : "Join the room to chat"}</small></div></div><div className="live-chat-messages" aria-live="polite">{messages.length ? messages.map((message) => <p key={message.id}><strong>{message.name}</strong><span>{message.text}</span></p>) : <p className="chat-empty">Say hello when you join.</p>}</div><form onSubmit={(event) => void sendChat(event)} className="live-chat-form"><input value={chatText} onChange={(event) => setChatText(event.target.value.slice(0, 300))} placeholder={connected ? "Write a message…" : "Join to send a message"} aria-label="Chat message" disabled={!connected}/><button type="submit" disabled={!connected || !chatText.trim()} aria-label="Send message">Send</button></form><small className="live-chat-note">Be kind. Don&apos;t record or share a session without permission.</small></aside>
    </div>
  </section>;
}
