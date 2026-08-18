import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Bot, Loader2, Send, Sparkles, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { chatWithSense } from "@/lib/tutor.functions";
import type { SenseMessage } from "@/lib/tutor.schemas";

const STORAGE_KEY = "algoplayground-sense-session";

export function SenseAiChat({ algorithm = null }: { algorithm?: string | null }) {
  const chat = useServerFn(chatWithSense);
  const [messages, setMessages] = useState<SenseMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved) as SenseMessage[]);
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const question = input.trim();
    if (!question || loading) return;
    const next: SenseMessage[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);
    try {
      const result = await chat({ data: { messages: next, algorithm } });
      setMessages([...next, { role: "assistant", content: result.answer }]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sense is unavailable right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="hidden sm:inline-flex">
          <Sparkles className="mr-2 h-4 w-4 text-primary" /> Sense AI
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[min(720px,85vh)] max-w-2xl flex-col gap-0 p-0">
        <DialogHeader className="border-b p-5 pr-12">
          <DialogTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /> Sense AI Tutor</DialogTitle>
          <DialogDescription>Ask any question about algorithms, code, or complexity.</DialogDescription>
        </DialogHeader>
        <ScrollArea className="min-h-0 flex-1 px-5 py-4">
          {messages.length === 0 ? (
            <div className="flex h-56 flex-col items-center justify-center text-center text-sm text-muted-foreground">
              <Sparkles className="mb-3 h-8 w-8 text-primary" />
              <p>What algorithm concept can I help you understand?</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={message.role === "user" ? "ml-auto max-w-[85%] rounded-lg bg-primary px-4 py-3 text-sm text-primary-foreground" : "max-w-[90%] rounded-lg bg-muted px-4 py-3 text-sm"}>
                  {message.role === "assistant" ? <div className="prose prose-sm prose-invert max-w-none"><ReactMarkdown>{message.content}</ReactMarkdown></div> : message.content}
                </div>
              ))}
              {loading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Sense is thinking…</div>}
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div ref={endRef} />
            </div>
          )}
        </ScrollArea>
        <div className="border-t p-4">
          <div className="flex items-end gap-2">
            <Textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void send(); } }} placeholder="Ask Sense a question…" className="max-h-32 min-h-11 resize-none" disabled={loading} />
            <Button size="icon" onClick={() => void send()} disabled={loading || !input.trim()} aria-label="Send question"><Send className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => { setMessages([]); sessionStorage.removeItem(STORAGE_KEY); }} disabled={messages.length === 0 || loading} aria-label="Clear conversation"><Trash2 className="h-4 w-4" /></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}