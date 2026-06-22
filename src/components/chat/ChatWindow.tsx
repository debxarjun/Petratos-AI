import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, Square, Paperclip, Sparkles, RotateCcw, Copy, Check, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";

type DBMessage = { id: string; role: string; parts: unknown; created_at: string };

function rowsToUIMessages(rows: DBMessage[]): UIMessage[] {
  return rows.map((r) => ({
    id: r.id,
    role: r.role as UIMessage["role"],
    parts: (Array.isArray(r.parts)
      ? r.parts
      : [{ type: "text", text: String(r.parts ?? "") }]) as UIMessage["parts"],
  }));
}

export function ChatWindow({
  threadId,
  initialMessages,
}: {
  threadId: string;
  initialMessages: DBMessage[];
}) {
  const initial = useMemo(() => rowsToUIMessages(initialMessages), [initialMessages]);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        fetch: async (input, init) => {
          const { data } = await supabase.auth.getSession();
          const token = data.session?.access_token;
          const headers = new Headers(init?.headers);
          if (token) headers.set("Authorization", `Bearer ${token}`);
          return fetch(input, { ...init, headers });
        },
      }),
    [],
  );

  const { messages, sendMessage, status, stop, regenerate, setMessages, error } = useChat({
    id: threadId,
    messages: initial,
    transport,
    onError: (e) => {
      console.error(e);
      toast.error(e.message || "Something went wrong");
    },
  });

  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<
    Array<{ url: string; mime: string; name: string }>
  >([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // Focus on mount and after status change
  useEffect(() => {
    textareaRef.current?.focus();
  }, [threadId, status]);

  const isStreaming = status === "submitted" || status === "streaming";
  const isEmpty = messages.length === 0;

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    const list = Array.from(files).slice(0, 4);
    for (const file of list) {
      if (file.size > 8 * 1024 * 1024) {
        toast.error(`${file.name} is over 8MB`);
        continue;
      }
      const reader = new FileReader();
      const dataUrl = await new Promise<string>((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      setAttachments((a) => [...a, { url: dataUrl, mime: file.type, name: file.name }]);
    }
  }

  async function submit() {
    const text = input.trim();
    if (!text && attachments.length === 0) return;
    if (isStreaming) return;

    const parts: UIMessage["parts"] = [];
    for (const a of attachments) {
      if (a.mime.startsWith("image/")) {
        parts.push({ type: "file", mediaType: a.mime, url: a.url, filename: a.name } as never);
      } else {
        parts.push({ type: "file", mediaType: a.mime, url: a.url, filename: a.name } as never);
      }
    }
    if (text) parts.push({ type: "text", text });

    setInput("");
    setAttachments([]);

    await sendMessage({ parts }, { body: { data: { threadId } } });
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 pt-10 pb-32 md:px-6">
          {isEmpty ? (
            <EmptyState
              onPick={(p) => {
                setInput(p);
                setTimeout(() => textareaRef.current?.focus(), 0);
              }}
            />
          ) : (
            <div className="space-y-6">
              {messages.map((m, idx) => (
                <MessageBubble
                  key={m.id}
                  message={m}
                  isLast={idx === messages.length - 1}
                  isStreaming={isStreaming && idx === messages.length - 1 && m.role === "assistant"}
                  onRegenerate={
                    idx === messages.length - 1 && m.role === "assistant" && !isStreaming
                      ? () => regenerate({ body: { data: { threadId } } })
                      : undefined
                  }
                />
              ))}
              {status === "submitted" && (
                <div className="flex gap-3">
                  <AssistantAvatar />
                  <div className="flex items-center text-muted-foreground">
                    <span className="shimmer-text text-sm">Thinking</span>
                    <span className="ml-1">
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </span>
                  </div>
                </div>
              )}
              {error && (
                <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                  {error.message}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2"
                    onClick={() => regenerate({ body: { data: { threadId } } })}
                  >
                    <RotateCcw className="mr-1 h-3 w-3" /> Retry
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Composer */}
      <div className="pointer-events-none sticky bottom-0 z-10 px-4 pb-5 md:px-6">
        <div className="pointer-events-auto mx-auto max-w-3xl">
          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {attachments.map((a, i) => (
                <div
                  key={i}
                  className="group relative flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5 text-xs"
                >
                  {a.mime.startsWith("image/") ? (
                    <img src={a.url} alt={a.name} className="h-8 w-8 rounded object-cover" />
                  ) : (
                    <Paperclip className="h-4 w-4" />
                  )}
                  <span className="max-w-[180px] truncate">{a.name}</span>
                  <button
                    onClick={() => setAttachments((arr) => arr.filter((_, j) => j !== i))}
                    className="ml-1 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-end gap-2 rounded-2xl border border-border bg-card p-2 shadow-lg">
            <input
              ref={fileRef}
              type="file"
              multiple
              hidden
              accept="image/*,application/pdf,.txt,.md,.csv,.json"
              onChange={(e) => {
                handleFiles(e.target.files);
                if (fileRef.current) fileRef.current.value = "";
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-xl"
              aria-label="Attach"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
              rows={1}
              placeholder="Message Lumen…"
              className="min-h-[40px] max-h-48 flex-1 resize-none border-0 bg-transparent px-1 py-2 shadow-none focus-visible:ring-0"
            />
            {isStreaming ? (
              <Button
                onClick={() => stop()}
                size="icon"
                variant="secondary"
                className="rounded-xl"
                aria-label="Stop"
              >
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={submit}
                size="icon"
                disabled={!input.trim() && attachments.length === 0}
                className="rounded-xl"
                aria-label="Send"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            Lumen can make mistakes. Verify important info.
          </p>
        </div>
      </div>
    </div>
  );
}

const SUGGESTION_POOL = [
  "Help me plan my week around 3 deep-work blocks",
  "Explain Postgres row-level security like I'm a junior dev",
  "Draft a polite follow-up email to a client who's gone quiet",
  "Brainstorm 5 product names for a sleep-tracking app",
  "Summarize the latest research on intermittent fasting",
  "Write a SQL query to find duplicate rows in a table",
  "Give me a 15-minute mobility routine for desk workers",
  "Outline a landing page for a B2B analytics tool",
  "Translate this paragraph into formal Japanese",
  "Compare Redis vs Postgres for a session store",
  "Suggest a weekend itinerary for Lisbon on a budget",
  "Roast my startup idea: AI for indoor plant care",
  "Explain the transformer architecture with an analogy",
  "Draft a heartfelt birthday message for my mentor",
  "Generate 10 catchy taglines for an eco fashion brand",
  "Help me debug a flaky Playwright test",
  "Plan a 7-day vegetarian meal prep under $50",
  "Write a cover letter for a senior PM role at a fintech",
  "Explain Zero Trust security to a non-technical exec",
  "Create a study plan for the AWS Solutions Architect exam",
  "Draft a polite Slack message declining a meeting",
  "Give me 5 creative date night ideas in winter",
  "Refactor this callback hell into async/await",
  "What are good interview questions for a staff engineer?",
];

function pickSuggestions(count: number): string[] {
  const pool = [...SUGGESTION_POOL];
  const out: string[] = [];
  for (let i = 0; i < count && pool.length; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

function EmptyState({ onPick }: { onPick: (p: string) => void }) {
  const suggestions = useMemo(() => pickSuggestions(4), []);
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground glow-primary">
        <Sparkles className="h-6 w-6" />
      </div>
      <h1 className="mt-6 font-display text-4xl tracking-tight md:text-5xl">
        How can I help today?
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Ask anything. Drop an image or PDF for analysis.
      </p>
      <div className="mt-8 grid w-full max-w-2xl gap-2 md:grid-cols-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="rounded-xl border border-border bg-card p-4 text-left text-sm transition-colors hover:border-primary/40 hover:bg-surface"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function AssistantAvatar() {
  return (
    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
      <Sparkles className="h-4 w-4" />
    </div>
  );
}

function MessageBubble({
  message,
  isStreaming,
  onRegenerate,
}: {
  message: UIMessage;
  isLast: boolean;
  isStreaming: boolean;
  onRegenerate?: () => void;
}) {
  const text = message.parts.map((p) => (p.type === "text" ? p.text : "")).join("");

  const fileParts = message.parts.filter(
    (p): p is Extract<UIMessage["parts"][number], { type: "file" }> => p.type === "file",
  );

  const [copied, setCopied] = useState(false);

  if (message.role === "user") {
    return (
      <div className="flex justify-end fade-in-up">
        <div className="flex max-w-[85%] flex-col items-end gap-2">
          {fileParts.length > 0 && (
            <div className="flex flex-wrap justify-end gap-2">
              {fileParts.map((p, i) => {
                const url = "url" in p ? (p as { url: string }).url : "";
                const mime = "mediaType" in p ? (p as { mediaType: string }).mediaType : "";
                const name =
                  "filename" in p ? ((p as { filename?: string }).filename ?? "file") : "file";
                if (mime.startsWith("image/")) {
                  return (
                    <img
                      key={i}
                      src={url}
                      alt={name}
                      className="max-h-64 rounded-xl border border-border"
                    />
                  );
                }
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs"
                  >
                    <Paperclip className="h-3.5 w-3.5" /> {name}
                  </div>
                );
              })}
            </div>
          )}
          {text && (
            <div className="rounded-2xl rounded-tr-md bg-user-bubble px-4 py-2.5 text-sm leading-relaxed text-user-bubble-foreground">
              {text}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 fade-in-up">
      <AssistantAvatar />
      <div className="min-w-0 flex-1">
        <div className="prose-chat text-[15px]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{text || "…"}</ReactMarkdown>
        </div>
        {!isStreaming && text && (
          <div className="mt-2 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 hover:opacity-100">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-muted-foreground"
              onClick={() => {
                navigator.clipboard.writeText(text);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? <Check className="mr-1 h-3 w-3" /> : <Copy className="mr-1 h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </Button>
            {onRegenerate && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs text-muted-foreground"
                onClick={onRegenerate}
              >
                <RotateCcw className="mr-1 h-3 w-3" />
                Regenerate
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
