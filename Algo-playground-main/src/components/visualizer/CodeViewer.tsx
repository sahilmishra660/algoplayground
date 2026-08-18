import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import {
  codeSnippets,
  languageLabels,
  type Language,
} from "@/lib/algorithms/code-snippets";
import { cn } from "@/lib/utils";

const languages: Language[] = ["javascript", "python", "java", "cpp"];

/**
 * Lightweight, dependency-free syntax highlighter. Tokenizes keywords,
 * strings, comments and numbers into styled spans — enough to make code
 * readable without pulling in a heavy highlighting library.
 */
const KEYWORDS =
  /\b(function|const|let|var|return|for|while|if|else|break|continue|def|void|int|boolean|bool|new|class|vector|swap|import|from|range|True|False|true|false|null|None|in|of)\b/g;

function highlight(line: string) {
  const parts: { text: string; cls: string }[] = [];
  // Comments first
  const commentMatch = line.match(/(\/\/.*$|#.*$)/);
  let code = line;
  let comment = "";
  if (commentMatch && commentMatch.index !== undefined) {
    comment = line.slice(commentMatch.index);
    code = line.slice(0, commentMatch.index);
  }

  const regex = /("[^"]*"|'[^']*'|\b\d+\b|[A-Za-z_]\w*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(code))) {
    if (m.index > last) parts.push({ text: code.slice(last, m.index), cls: "" });
    const tok = m[0];
    let cls = "";
    if (/^["']/.test(tok)) cls = "text-emerald-400";
    else if (/^\d+$/.test(tok)) cls = "text-amber-400";
    else if (KEYWORDS.test(tok)) cls = "text-primary font-medium";
    KEYWORDS.lastIndex = 0;
    parts.push({ text: tok, cls });
    last = m.index + tok.length;
  }
  if (last < code.length) parts.push({ text: code.slice(last), cls: "" });
  if (comment) parts.push({ text: comment, cls: "text-muted-foreground italic" });
  return parts;
}

export function CodeViewer({ slug }: { slug: string }) {
  const [lang, setLang] = useState<Language>("javascript");
  const [copied, setCopied] = useState(false);
  const snippet = codeSnippets[slug]?.[lang] ?? "// Implementation coming soon.";
  const lines = snippet.split("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    toast.success("Code copied to clipboard.");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <div className="flex gap-1">
          {languages.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                lang === l
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {languageLabels[l]}
            </button>
          ))}
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-relaxed">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="mr-4 w-6 select-none text-right text-muted-foreground/50">
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {highlight(line).map((p, j) => (
                    <span key={j} className={p.cls}>
                      {p.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
