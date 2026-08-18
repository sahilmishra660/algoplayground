import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AlgorithmCard } from "@/components/AlgorithmCard";
import { Input } from "@/components/ui/input";
import {
  algorithms,
  categories,
  difficulties,
  type AlgoCategory,
  type Difficulty,
} from "@/lib/algorithms/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/algorithms")({
  head: () => ({
    meta: [
      { title: "Algorithms — AlgoPlayground" },
      {
        name: "description",
        content:
          "Browse and filter interactive algorithm visualizers by category and difficulty — sorting, searching, trees and graphs.",
      },
      { property: "og:title", content: "Algorithms — AlgoPlayground" },
      {
        property: "og:description",
        content: "Interactive algorithm visualizers filtered by category and difficulty.",
      },
    ],
  }),
  component: AlgorithmsPage,
});

function AlgorithmsPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<AlgoCategory | "All">("All");
  const [diff, setDiff] = useState<Difficulty | "All">("All");

  const filtered = useMemo(() => {
    return algorithms.filter((a) => {
      const matchesQuery =
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.summary.toLowerCase().includes(query.toLowerCase());
      const matchesCat = cat === "All" || a.category === cat;
      const matchesDiff = diff === "All" || a.difficulty === diff;
      return matchesQuery && matchesCat && matchesDiff;
    });
  }, [query, cat, diff]);

  const Chip = ({
    active,
    onClick,
    children,
  }: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground shadow-glow"
          : "glass text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Algorithm library
        </h1>
        <p className="mt-2 text-muted-foreground">
          Search, filter and dive into interactive visualizations.
        </p>

        <div className="mt-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search algorithms..."
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={cat === "All"} onClick={() => setCat("All")}>
              All categories
            </Chip>
            {categories.map((c) => (
              <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
                {c}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={diff === "All"} onClick={() => setDiff("All")}>
              Any level
            </Chip>
            {difficulties.map((d) => (
              <Chip key={d} active={diff === d} onClick={() => setDiff(d)}>
                {d}
              </Chip>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 text-center text-muted-foreground">
            No algorithms match your filters.
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <AlgorithmCard key={a.slug} algo={a} index={i} />
            ))}
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
