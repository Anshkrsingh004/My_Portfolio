import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./ui/Icons";
import { GREETING, SUGGESTED, buildKnowledge, localAnswer } from "../lib/assistant";
import { profile } from "../data/content";

/* Renders text with clickable URLs and email addresses. */
function Linkify({ text }) {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.\w+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^https?:\/\//.test(part))
          return (
            <a key={i} href={part} target="_blank" rel="noreferrer" className="text-[var(--accent)] underline underline-offset-2">
              {part}
            </a>
          );
        if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(part))
          return (
            <a key={i} href={`mailto:${part}`} className="text-[var(--accent)] underline underline-offset-2">
              {part}
            </a>
          );
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading, open]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const userMsg = { role: "user", content };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          context: buildKnowledge(),
        }),
      });
      const ct = res.headers.get("content-type") || "";
      if (!res.ok || !ct.includes("application/json")) throw new Error("no api");
      const data = await res.json();
      reply = data && data.reply ? data.reply : localAnswer(content);
    } catch {
      reply = localAnswer(content);
    }

    setMessages((m) => [...m, { role: "assistant", content: reply }]);
    setLoading(false);
    inputRef.current?.focus();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const showSuggestions = messages.length <= 1 && !loading;

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 300, damping: 20 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close assistant" : "Ask AI about Ansh"}
        className="glow fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-3 font-medium text-[#04121a] shadow-lg"
      >
        <Icon name={open ? "close" : "chat"} size={20} />
        {!open && <span className="hidden text-sm sm:inline">Ask AI</span>}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[var(--color-bg)]" />
          </span>
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 z-50 flex h-[70vh] max-h-[560px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)]/95 backdrop-blur-xl sm:right-6"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-[var(--color-line)] bg-[var(--color-surface-2)]/60 p-4">
              <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-[#04121a]">
                <Icon name="spark" size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold leading-tight">
                  {profile.firstName}'s AI Assistant
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online · ask me anything
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-full text-[var(--color-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-ink)]"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            {/* messages — data-lenis-prevent stops Lenis from hijacking the wheel here */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-[#04121a]"
                        : "rounded-bl-sm bg-white/5 text-[var(--color-ink)]"
                    }`}
                  >
                    {m.role === "assistant" ? <Linkify text={m.content} /> : m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white/5 px-2 py-1">
                    <TypingDots />
                  </div>
                </div>
              )}

              {showSuggestions && (
                <div className="space-y-2 pt-1">
                  <p className="px-1 text-xs text-[var(--color-muted)]">Try asking:</p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="chip !text-[var(--color-ink)] transition-colors hover:!border-[var(--accent)]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* input */}
            <div className="border-t border-[var(--color-line)] p-3">
              <div className="flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-white/5 px-3 py-1.5 focus-within:border-[var(--accent)]/60">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask about Ansh…"
                  className="flex-1 bg-transparent py-1.5 text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-muted)]"
                />
                <button
                  onClick={() => send()}
                  disabled={!input.trim() || loading}
                  aria-label="Send"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-[#04121a] transition-opacity disabled:opacity-40"
                >
                  <Icon name="send" size={16} />
                </button>
              </div>
              <p className="mt-2 text-center text-[0.65rem] text-[var(--color-muted)]">
                AI assistant · answers based on Ansh's profile
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
