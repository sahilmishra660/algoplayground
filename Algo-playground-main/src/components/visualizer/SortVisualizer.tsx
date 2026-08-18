import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { sortGenerators, type SortStep } from "@/lib/algorithms/sorting";

interface Props {
  slug: string;
}

function randomArray(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 8);
}

const MIN_DELAY = 40;
const MAX_DELAY = 900;

export function SortVisualizer({ slug }: Props) {
  const generator = sortGenerators[slug];
  const [baseArray, setBaseArray] = useState<number[]>(() => randomArray(12));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(55); // 0-100 slider
  const [customInput, setCustomInput] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const steps: SortStep[] = useMemo(
    () => (generator ? generator(baseArray) : []),
    [generator, baseArray],
  );

  const current = steps[stepIndex] ?? {
    array: baseArray,
    compared: [],
    swapped: [],
    sorted: [],
    description: "",
  };
  const atEnd = stepIndex >= steps.length - 1;

  const delay = useMemo(
    () => MAX_DELAY - ((speed / 100) * (MAX_DELAY - MIN_DELAY)),
    [speed],
  );

  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => {
    if (!playing) return;
    if (atEnd) {
      setPlaying(false);
      return;
    }
    timer.current = setTimeout(() => setStepIndex((i) => i + 1), delay);
    return clearTimer;
  }, [playing, stepIndex, atEnd, delay]);

  // Reset playback when the underlying data changes.
  useEffect(() => {
    setStepIndex(0);
    setPlaying(false);
  }, [baseArray]);

  const handlePlayPause = () => {
    if (atEnd) {
      setStepIndex(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const next = useCallback(() => {
    setPlaying(false);
    setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  }, [steps.length]);

  const prev = useCallback(() => {
    setPlaying(false);
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);

  const restart = () => {
    setPlaying(false);
    setStepIndex(0);
  };

  const randomize = () => {
    setBaseArray(randomArray(baseArray.length));
  };

  const applyCustom = () => {
    const parsed = customInput
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n > 0);
    if (parsed.length < 2) {
      toast.error("Enter at least 2 positive numbers, separated by commas.");
      return;
    }
    if (parsed.length > 30) {
      toast.error("Please use 30 numbers or fewer for a clear visualization.");
      return;
    }
    setBaseArray(parsed.map((n) => Math.min(n, 200)));
    setCustomInput("");
    toast.success("Custom data loaded.");
  };

  const maxVal = Math.max(...current.array, 1);

  const colorFor = (i: number): string => {
    if (current.sorted.includes(i)) return "var(--color-neon-cyan)";
    if (current.swapped.includes(i)) return "var(--color-primary)";
    if (current.compared.includes(i)) return "var(--color-neon-blue)";
    if (current.pivot === i) return "var(--color-chart-4)";
    return "color-mix(in oklab, var(--muted-foreground) 45%, transparent)";
  };

  if (!generator) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
        This visualizer is coming soon.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Visualization stage */}
      <div className="glass-strong relative overflow-hidden rounded-2xl p-4 sm:p-6">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex h-[46vh] min-h-[280px] items-end justify-center gap-[3px] sm:gap-1.5">
          {current.array.map((v, i) => (
            <motion.div
              key={i}
              layout
              className="relative flex-1 rounded-t-md"
              style={{
                height: `${(v / maxVal) * 100}%`,
                background: colorFor(i),
                boxShadow: current.compared.includes(i) || current.swapped.includes(i)
                  ? "0 0 14px -2px var(--color-primary)"
                  : "none",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              {current.array.length <= 20 && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-medium text-muted-foreground">
                  {v}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Step description */}
      <div className="glass flex items-center justify-between gap-4 rounded-xl px-4 py-3">
        <p className="text-sm text-foreground">{current.description}</p>
        <span className="shrink-0 text-xs font-medium text-muted-foreground">
          Step {stepIndex + 1} / {steps.length}
        </span>
      </div>

      {/* Controls */}
      <div className="glass space-y-4 rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button variant="outline" size="icon" onClick={prev} disabled={stepIndex === 0} aria-label="Previous step">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button onClick={handlePlayPause} className="min-w-28 shadow-glow">
            {playing ? (
              <>
                <Pause className="mr-2 h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" /> {atEnd ? "Replay" : stepIndex === 0 ? "Play" : "Resume"}
              </>
            )}
          </Button>
          <Button variant="outline" size="icon" onClick={next} disabled={atEnd} aria-label="Next step">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={restart} aria-label="Restart">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="secondary" onClick={randomize}>
            <Shuffle className="mr-2 h-4 w-4" /> Random
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Speed</span>
              <span>{Math.round(speed)}%</span>
            </label>
            <Slider
              value={[speed]}
              min={1}
              max={100}
              step={1}
              onValueChange={(v) => setSpeed(v[0])}
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium text-muted-foreground">
              Custom data (comma-separated)
            </label>
            <div className="flex gap-2">
              <Input
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyCustom()}
                placeholder="e.g. 34, 7, 23, 32, 5, 62"
              />
              <Button variant="outline" onClick={applyCustom}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        {[
          ["Comparing", "var(--color-neon-blue)"],
          ["Swapping", "var(--color-primary)"],
          ["Pivot / Key", "var(--color-chart-4)"],
          ["Sorted", "var(--color-neon-cyan)"],
        ].map(([label, color]) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm" style={{ background: color }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
