"use client";

import { useEffect, useRef, useState } from "react";
import { storeApi } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import type { ChatMessage } from "@/lib/types";

export function LiveChatWidget() {
  const { user } = useStore();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const sessionIdRef = useRef("web-guest");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const existing = localStorage.getItem("teajoy_chat_session");
      if (existing) {
        sessionIdRef.current = existing;
      } else {
        const fresh = `web-${Date.now()}`;
        localStorage.setItem("teajoy_chat_session", fresh);
        sessionIdRef.current = fresh;
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    storeApi
      .getMessages(sessionIdRef.current)
      .then((res) => {
        if (res.data) setMessages(res.data);
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setSending(true);
    setInput("");
    try {
      const res = await storeApi.sendMessage({
        sessionId: sessionIdRef.current,
        sender: "customer",
        senderName: user?.fullName || "Khách Hàng",
        message: text,
      });
      setMessages((prev) => {
        const next = [...prev, res.data];
        if (res.autoReply) next.push(res.autoReply);
        return next;
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `local-${Date.now()}`,
          sessionId: sessionIdRef.current,
          sender: "bot",
          senderName: "Trợ Lý Đô Đô",
          message: "Hiện máy chủ đang ngoại tuyến, bạn vui lòng thử lại sau nhé!",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-96 w-80 flex-col overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-gradient-to-r from-red-600 to-amber-500 px-4 py-3 text-white">
            <div>
              <div className="text-sm font-bold">Trợ Lý Trà Sữa ĐÔ ĐÔ 🧋</div>
              <div className="text-[11px] text-amber-100">Hỏi menu, voucher hoặc đơn hàng</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-1 text-sm font-bold hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto bg-amber-50/40 p-3 text-xs">
            {messages.map((m) => {
              const isCustomer = m.sender === "customer";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isCustomer ? "items-end" : "items-start"}`}
                >
                  <span className="mb-0.5 text-[10px] text-stone-400">{m.senderName}</span>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 leading-relaxed ${
                      isCustomer
                        ? "bg-red-600 text-white"
                        : "border border-amber-100 bg-white text-stone-800 shadow-sm"
                    }`}
                  >
                    {m.message}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSend} className="flex gap-2 border-t border-stone-100 bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về menu, voucher..."
              className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none focus:border-red-500"
            />
            <button
              type="submit"
              disabled={sending}
              className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              Gửi
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-13 items-center gap-2 rounded-full bg-red-600 px-4 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-red-700"
      >
        <span>💬</span>
        <span className="hidden sm:inline">{open ? "Đóng chat" : "Tư vấn Đô Đô"}</span>
      </button>
    </div>
  );
}
