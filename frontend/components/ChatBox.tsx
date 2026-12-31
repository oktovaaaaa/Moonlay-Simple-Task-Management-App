"use client";

import { SendHorizontal, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { askChatbot } from "@/lib/api";

type Message = { from: "user" | "ai" | "error"; text: string };

const examples = [
  "Tampilkan semua task yang belum selesai",
  "Berapa jumlah task yang sudah selesai?",
  "Tugas apa saja yang deadlinenya hari ini?",
  "Task saya apa saja?",
];

const styles = {
  user: "ml-auto bg-primary text-white",
  ai: "bg-surface",
  error: "bg-red-50 text-red-700",
};

// tetap terpasang saat ditutup supaya isi percakapan tidak hilang.
export default function ChatBox({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    input.current?.focus();
  }, [open]);

  useEffect(() => {
    bottom.current?.scrollIntoView();
  }, [messages, open]);

  const addMessage = (message: Message) => setMessages((messages) => [...messages, message]);

  async function ask(text: string) {
    if (!text.trim() || loading) return;
    addMessage({ from: "user", text: text.trim() });
    setQuestion("");
    setLoading(true);
    try {
      const { answer } = await askChatbot(text.trim());
      addMessage({ from: "ai", text: answer });
    } catch (error) {
      addMessage({ from: "error", text: (error as Error).message });
    }
    setLoading(false);
  }

  function submitQuestion(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Asisten AI"
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white text-ink backdrop:bg-ink/40"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-2 border-b border-line px-5 py-4">
          <Sparkles size={18} className="text-primary" />
          <h2 className="mr-auto text-lg font-bold">Asisten AI</h2>
          <button aria-label="Tutup" className="button-icon" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
        </header>

        <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-5 text-sm">
          {messages.length === 0 && (
            <>
              <p className="text-muted">Tanya apa saja tentang task tim, misalnya:</p>
              {examples.map((example) => (
                <button key={example} className="button-text border border-line text-left" onClick={() => ask(example)}>
                  {example}
                </button>
              ))}
            </>
          )}
          {messages.map(({ from, text }, index) => (
            <div
              key={index}
              className={`w-fit max-w-[85%] space-y-2 rounded-2xl px-4 py-3 wrap-break-word ${styles[from]}`}
            >
              {from === "ai" ? text.split("\n").map((line, index) => <Line key={index} text={line} />) : text}
            </div>
          ))}
          {loading && <p className="text-muted">Sedang mencari...</p>}
          <div ref={bottom} />
        </div>

        <form onSubmit={submitQuestion} className="flex gap-2 border-t border-line p-4">
          <input
            ref={input}
            aria-label="Pertanyaan"
            placeholder="Tulis pertanyaan"
            className="input mt-0 h-11 text-sm"
            maxLength={500}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
          <button aria-label="Kirim" className="button h-11" disabled={loading || !question.trim()}>
            <SendHorizontal size={18} />
          </button>
        </form>
      </div>
    </dialog>
  );
}

// baris daftar seperti "- Judul | Status | Deadline | Nama" tampil sebagai kartu kecil.
function Line({ text }: { text: string }) {
  const [title, ...details] = text.replace(/^- /, "").split(" | ");
  if (details.length === 0) return <p>{text}</p>;

  return (
    <div className="rounded-lg bg-white px-3 py-2">
      <p className="font-semibold">{title}</p>
      <p className="text-xs text-muted">{details.join(" · ")}</p>
    </div>
  );
}
