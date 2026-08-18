import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Difficulty } from "@/lib/algorithms/catalog";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice — AlgoPlayground" },
      {
        name: "description",
        content:
          "Test your algorithm knowledge with multiple-choice questions across difficulty levels and track your score.",
      },
    ],
  }),
  component: Practice,
});

interface Question {
  q: string;
  options: string[];
  answer: number;
  difficulty: Difficulty;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    q: "What is the average time complexity of Bubble Sort?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 2,
    difficulty: "Beginner",
    explanation: "Bubble Sort compares adjacent pairs across nested loops, giving O(n²) on average.",
  },
  {
    q: "Which sorting algorithm is stable AND guaranteed O(n log n)?",
    options: ["Quick Sort", "Merge Sort", "Heap Sort", "Selection Sort"],
    answer: 1,
    difficulty: "Intermediate",
    explanation: "Merge Sort is stable and always runs in O(n log n), at the cost of O(n) extra space.",
  },
  {
    q: "What causes Quick Sort's worst-case O(n²) behavior?",
    options: [
      "Too much recursion depth",
      "A consistently poor pivot choice",
      "Using extra memory",
      "Comparing equal elements",
    ],
    answer: 1,
    difficulty: "Intermediate",
    explanation: "A bad pivot (e.g. always the smallest/largest) creates unbalanced partitions → O(n²).",
  },
  {
    q: "Heap Sort's space complexity is:",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: 2,
    difficulty: "Advanced",
    explanation: "Heap Sort sorts in place using the array itself as the heap → O(1) auxiliary space.",
  },
  {
    q: "Which algorithm is best for a nearly-sorted array?",
    options: ["Selection Sort", "Insertion Sort", "Heap Sort", "Merge Sort"],
    answer: 1,
    difficulty: "Beginner",
    explanation: "Insertion Sort is adaptive: nearly-sorted input approaches its O(n) best case.",
  },
  {
    q: "Selection Sort minimizes which operation?",
    options: ["Comparisons", "Swaps", "Recursive calls", "Memory reads"],
    answer: 1,
    difficulty: "Intermediate",
    explanation: "Selection Sort performs at most n-1 swaps — one per pass — though comparisons stay O(n²).",
  },
];

function Practice() {
  const questions = useMemo(() => QUESTIONS, []);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    setAnswered((a) => a + 1);
    if (i === current.answer) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setFinished(false);
  };

  const diffColor: Record<Difficulty, string> = {
    Beginner: "text-emerald-400",
    Intermediate: "text-amber-400",
    Advanced: "text-rose-400",
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold tracking-tight">Practice mode</h1>
          <div className="glass rounded-full px-4 py-1.5 text-sm font-medium">
            Score: <span className="text-primary">{score}</span> / {answered}
          </div>
        </div>

        {finished ? (
          <div className="mt-10 glass-strong glow-ring rounded-3xl p-10 text-center">
            <div className="font-display text-5xl font-bold text-gradient">
              {score}/{questions.length}
            </div>
            <p className="mt-3 text-muted-foreground">
              {score === questions.length
                ? "Perfect score — you've mastered these!"
                : score >= questions.length / 2
                  ? "Nice work! Review the ones you missed and try again."
                  : "Keep practicing — revisit the visualizers to sharpen up."}
            </p>
            <Button onClick={restart} className="mt-8 shadow-glow">
              <RotateCcw className="mr-2 h-4 w-4" /> Try again
            </Button>
          </div>
        ) : (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 glass-strong rounded-3xl p-8"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                Question {index + 1} of {questions.length}
              </span>
              <span className={cn("font-medium", diffColor[current.difficulty])}>
                {current.difficulty}
              </span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold">{current.q}</h2>

            <div className="mt-6 space-y-3">
              {current.options.map((opt, i) => {
                const isCorrect = i === current.answer;
                const isChosen = i === selected;
                const show = selected !== null;
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    disabled={show}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                      !show && "glass hover:border-primary/40",
                      show && isCorrect && "border-emerald-400/60 bg-emerald-400/10",
                      show && isChosen && !isCorrect && "border-rose-400/60 bg-rose-400/10",
                      show && !isCorrect && !isChosen && "opacity-60",
                    )}
                  >
                    {opt}
                    {show && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                    {show && isChosen && !isCorrect && <XCircle className="h-5 w-5 text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-5"
              >
                <p className="glass rounded-xl p-4 text-sm text-muted-foreground">
                  {current.explanation}
                </p>
                <Button onClick={nextQuestion} className="mt-4 w-full shadow-glow">
                  {index + 1 >= questions.length ? "See results" : "Next question"}
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
