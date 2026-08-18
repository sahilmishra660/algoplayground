import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Lock } from "lucide-react";
import type { AlgorithmMeta } from "@/lib/algorithms/catalog";
import { Badge } from "@/components/ui/badge";

const categoryColor: Record<string, string> = {
  Sorting: "bg-primary/15 text-primary",
  Searching: "bg-accent/15 text-accent",
  Trees: "bg-chart-4/15 text-chart-4",
  Graphs: "bg-chart-5/15 text-chart-5",
};

const difficultyColor: Record<string, string> = {
  Beginner: "text-emerald-400",
  Intermediate: "text-amber-400",
  Advanced: "text-rose-400",
};

export function AlgorithmCard({ algo, index = 0 }: { algo: AlgorithmMeta; index?: number }) {
  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      className={`group relative h-full overflow-hidden rounded-2xl glass p-5 transition-all ${
        algo.available
          ? "hover:-translate-y-1 hover:glow-ring hover:border-primary/40"
          : "opacity-70"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${categoryColor[algo.category]}`}
        >
          {algo.category}
        </span>
        {!algo.available && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" /> Soon
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold">{algo.name}</h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
        {algo.summary}
      </p>

      <div className="mt-4 flex items-center justify-between text-xs">
        <span className={`font-medium ${difficultyColor[algo.difficulty]}`}>
          {algo.difficulty}
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-3 w-3" /> {algo.timeComplexity.average}
        </span>
      </div>

      {algo.available && (
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Visualize <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </motion.div>
  );

  if (!algo.available) return inner;

  return (
    <Link to="/visualizer/$algo" params={{ algo: algo.slug }} className="block h-full">
      {inner}
    </Link>
  );
}
