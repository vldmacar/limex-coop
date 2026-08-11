"use client";

import { useEffect, useRef, useState } from "react";
import { findAnswer, getSuggestions } from "@/lib/faq";

let idCounter = 0;
const nextId = () => {
  idCounter += 1;
  return `m${idCounter}`;
};

export default function ChatAgent({ t, locale }) {
  const suggestions = getSuggestions(locale);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: nextId(), from: "bot", text: t.chat.greeting },
  ]);
  const [chips, setChips] = useState(suggestions);

  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(text) {
    const question = text.trim();
    if (!question) return;

    const match = findAnswer(question, locale);
    const reply = match ? match.a : t.chat.fallback;

    setMessages((prev) => [
      ...prev,
      { id: nextId(), from: "user", text: question },
      { id: nextId(), from: "bot", text: reply },
    ]);

    // After a miss, put the common questions back within reach.
    setChips(match ? suggestions.filter((s) => s.id !== match.id).slice(0, 3) : suggestions);
    setInput("");
  }

  return (
    <>
      {/* Panel */}
      <div
        className={`fixed z-50 transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        } inset-x-3 bottom-[150px] md:inset-x-auto md:bottom-[92px] md:right-6 md:w-[380px]`}
        aria-hidden={!open}
      >
        <div className="card flex max-h-[70vh] flex-col overflow-hidden shadow-[var(--shadow-lift)] md:max-h-[540px]">
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3.5">
            <div>
              <p className="font-display text-[0.98rem]" style={{ fontWeight: 600 }}>
                {t.chat.title}
              </p>
              <p className="mt-0.5 text-[0.76rem] leading-snug text-muted">
                {t.chat.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.chat.close}
              className="-mr-1 -mt-1 p-1.5 text-muted transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={m.from === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <p
                  className={`max-w-[85%] rounded-[var(--radius)] px-3.5 py-2.5 text-[0.88rem] leading-relaxed ${
                    m.from === "user"
                      ? "bg-brand text-onbrand"
                      : "border border-line bg-bg text-ink"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}

            {chips.length > 0 ? (
              <div className="pt-1">
                <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  {t.chat.suggestionsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {chips.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => ask(s.q)}
                      className="rounded-[var(--radius)] border border-line bg-surface px-3 py-1.5 text-left text-[0.8rem] leading-snug transition-colors hover:border-brand hover:text-brand"
                    >
                      {s.q}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="border-t border-line p-3"
          >
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                className="field !py-2.5 !text-[0.88rem]"
                aria-label={t.chat.placeholder}
              />
              <button
                type="submit"
                className="btn btn-primary !px-3.5 !py-2.5"
                aria-label={t.chat.send}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h13M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-center text-[0.68rem] text-muted">
              {t.chat.disclaimer}
            </p>
          </form>
        </div>
      </div>

      {/* Launcher */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setTimeout(() => inputRef.current && inputRef.current.focus(), 220);
        }}
        aria-label={t.chat.fabLabel}
        aria-expanded={open}
        className="fixed bottom-[86px] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-onbrand shadow-[var(--shadow-lift)] transition-transform hover:scale-105 active:scale-95 md:bottom-6 md:right-6"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path
              d="M20 12a8 8 0 1 1-3.2-6.4M4.6 19.4 6 16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="12.5" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
          </svg>
        )}
      </button>
    </>
  );
}
