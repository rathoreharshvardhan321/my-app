"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "";
  }
}

export default function CommunityLive() {
  const { data: session } = useSession();
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const pusherRef = useRef(null);
  const channelRef = useRef(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/messages");
    if (!res.ok) return;
    const data = await res.json();
    setMessages(data.messages ?? []);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let pollId;

    load();

    const key = process.env.NEXT_PUBLIC_PUSHER_KEY;
    const cluster = process.env.NEXT_PUBLIC_PUSHER_CLUSTER;

    if (key && cluster) {
      import("pusher-js").then(({ default: Pusher }) => {
        if (cancelled) return;
        const pusher = new Pusher(key, { cluster });
        pusherRef.current = pusher;
        const ch = pusher.subscribe("community");
        channelRef.current = ch;
        ch.bind("new-message", (payload) => {
          if (!payload?.message) return;
          setMessages((prev) => {
            if (prev.some((m) => m.id === payload.message.id)) return prev;
            return [...prev, payload.message];
          });
        });
      });
    } else {
      pollId = setInterval(load, 8000);
    }

    return () => {
      cancelled = true;
      if (pollId) clearInterval(pollId);
      channelRef.current?.unbind_all();
      channelRef.current?.unsubscribe();
      pusherRef.current?.disconnect();
    };
  }, [load]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const text = body.trim();
    if (!text) return;
    setSending(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: text }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not send");
        return;
      }
      setBody("");
      if (data.message) {
        setMessages((prev) => {
          if (prev.some((m) => m.id === data.message.id)) return prev;
          return [...prev, data.message];
        });
      } else {
        load();
      }
    } finally {
      setSending(false);
    }
  }

  const liveMode = Boolean(
    process.env.NEXT_PUBLIC_PUSHER_KEY && process.env.NEXT_PUBLIC_PUSHER_CLUSTER
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Real-time:{" "}
          <span className={liveMode ? "text-emerald-400" : "text-amber-400"}>
            {liveMode ? "Pusher connected" : "Polling every 8s (add Pusher keys for instant)"}
          </span>
        </span>
        <span className="text-slate-600">Logged in as {session?.user?.email}</span>
      </div>

      <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-white/[0.08] bg-slate-950/60 p-4">
        {messages.length === 0 ? (
          <p className="text-center text-sm text-slate-500">No messages yet — say hello.</p>
        ) : (
          messages.map((m) => (
            <article
              key={m.id}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
            >
              <p className="text-sm text-slate-200">{m.body}</p>
              <p className="mt-2 text-xs text-slate-500">
                {m.user?.name || m.user?.email || "Member"} · {formatTime(m.createdAt)}
              </p>
            </article>
          ))
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        {error ? (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        ) : null}
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="Ask a doubt, share feedback, or coordinate with batchmates…"
          className="w-full resize-y rounded-xl border border-white/10 bg-[#050810] px-4 py-3 text-sm text-white outline-none ring-violet-500/30 focus:ring-2"
        />
        <button
          type="submit"
          disabled={sending || !body.trim()}
          className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 disabled:opacity-50"
        >
          {sending ? "Sending…" : "Post message"}
        </button>
      </form>
    </div>
  );
}
