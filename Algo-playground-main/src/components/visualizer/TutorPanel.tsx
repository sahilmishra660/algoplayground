import { Brain, Clock, Lightbulb, Loader2, RefreshCw, Sparkles, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import type { AlgorithmMeta } from "@/lib/algorithms/catalog";
import { explainAlgorithm } from "@/lib/tutor.functions";
import { Button } from "@/components/ui/button";

function Section({
  icon,
  title,
  action,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            {icon}
          </span>
          <h3 className="font-display text-sm font-semibold">{title}</h3>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function AiExplanation({ algo }: { algo: AlgorithmMeta }) {
  const explain = useServerFn(explainAlgorithm);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await explain({
        data: { name: algo.name, category: algo.category, summary: algo.summary },
      });
      setExplanation(res.explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the AI explanation.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algo.slug]);

  return (
    <Section
      icon={<Sparkles className="h-4 w-4" />}
      title="AI Tutor"
      action={
        !loading && (
          <Button variant="ghost" size="sm" onClick={load} className="h-7 px-2 text-xs">
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Regenerate
          </Button>
        )
      }
    >
      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Generating explanation…
        </div>
      ) : error ? (
        <div className="space-y-3">
          <p className="text-sm text-rose-400">{error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            <RefreshCw className="mr-2 h-3.5 w-3.5" /> Try again
          </Button>
        </div>
      ) : (
        <div className="prose prose-sm prose-invert max-w-none text-sm text-muted-foreground">
          <ReactMarkdown>{explanation ?? ""}</ReactMarkdown>
        </div>
      )}
    </Section>
  );
}

export function TutorPanel({ algo }: { algo: AlgorithmMeta }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <AiExplanation algo={algo} />
      </div>

      <Section icon={<Clock className="h-4 w-4" />} title="Complexity">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Best case</dt>
            <dd className="font-mono text-emerald-400">{algo.timeComplexity.best}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Average case</dt>
            <dd className="font-mono text-amber-400">{algo.timeComplexity.average}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Worst case</dt>
            <dd className="font-mono text-rose-400">{algo.timeComplexity.worst}</dd>
          </div>
          <div className="flex justify-between border-t pt-2">
            <dt className="text-muted-foreground">Space</dt>
            <dd className="font-mono">{algo.spaceComplexity}</dd>
          </div>
        </dl>
      </Section>

      {algo.analogy && (
        <Section icon={<Brain className="h-4 w-4" />} title="Real-life analogy">
          <p className="text-sm text-muted-foreground">{algo.analogy}</p>
        </Section>
      )}

      {algo.tips && algo.tips.length > 0 && (
        <Section icon={<Lightbulb className="h-4 w-4" />} title="Interview tips">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {algo.tips.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {algo.mistakes && algo.mistakes.length > 0 && (
        <Section icon={<TriangleAlert className="h-4 w-4" />} title="Common mistakes">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {algo.mistakes.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                {t}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
