import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Boxes,
  Bot,
  Code2,
  Gauge,
  GraduationCap,
  ListChecks,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AlgorithmCard } from "@/components/AlgorithmCard";
import { Button } from "@/components/ui/button";
import { algorithms } from "@/lib/algorithms/catalog";

export const Route = createFileRoute("/")({
  component: Landing,
});

const features = [
  {
    icon: Play,
    title: "Step-by-step playback",
    desc: "Play, pause, resume, and scrub forward or backward through every operation at your own pace.",
  },
  {
    icon: Bot,
    title: "Built-in tutor",
    desc: "Understand what happened, why it happened, complexity, interview tips and common mistakes.",
  },
  {
    icon: Code2,
    title: "Code playground",
    desc: "Read clean, syntax-highlighted implementations in JavaScript, Python, Java and C++.",
  },
  {
    icon: Gauge,
    title: "Speed & custom data",
    desc: "Control animation speed, generate random arrays, or feed in your own custom input.",
  },
  {
    icon: ListChecks,
    title: "Practice mode",
    desc: "Test yourself with multiple-choice questions across difficulty levels and track your score.",
  },
  {
    icon: GraduationCap,
    title: "Progress tracking",
    desc: "Favorites, recently viewed, completion progress and a daily learning streak.",
  },
];

const testimonials = [
  {
    quote:
      "Finally an algorithm tool that actually shows what's happening. The step controls made quicksort click for me in minutes.",
    name: "Aisha K.",
    role: "CS Student",
  },
  {
    quote:
      "I use AlgoPlayground to prep for interviews. The complexity breakdowns and common mistakes are gold.",
    name: "Daniel R.",
    role: "Frontend Engineer",
  },
  {
    quote:
      "Beautiful, fast, and genuinely educational. My students love visualizing merge sort side-by-side with the code.",
    name: "Prof. Mendez",
    role: "University Lecturer",
  },
];

function Landing() {
  const sorting = algorithms.filter((a) => a.category === "Sorting");

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-radial-glow)" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI-powered algorithm visualization
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              See how algorithms
              <br />
              <span className="text-gradient">actually think.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Learn data structures and algorithms through interactive
              animations, step-by-step execution and clear, guided explanations —
              built for students and developers.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/algorithms">
                  <Play className="mr-2 h-4 w-4" /> Start visualizing
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Create free account
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Floating preview bars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="glass-strong glow-ring rounded-3xl p-6">
              <div className="flex h-56 items-end justify-center gap-2">
                {[35, 62, 18, 80, 44, 95, 27, 70, 53, 88, 12, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{
                      background:
                        i % 4 === 0
                          ? "var(--color-primary)"
                          : i % 4 === 1
                            ? "var(--color-neon-blue)"
                            : i % 4 === 2
                              ? "var(--color-chart-4)"
                              : "var(--color-neon-cyan)",
                    }}
                    initial={{ height: "10%" }}
                    animate={{ height: `${h}%` }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.05,
                      repeat: Infinity,
                      repeatType: "reverse",
                      repeatDelay: 1.5,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to master algorithms
          </h2>
          <p className="mt-4 text-muted-foreground">
            A complete learning environment that goes far beyond static diagrams.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
              className="glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Algorithm preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Start with sorting
            </h2>
            <p className="mt-2 text-muted-foreground">
              Six fully interactive sorting visualizers, with more categories on
              the way.
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/algorithms">View all</Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorting.map((a, i) => (
            <AlgorithmCard key={a.slug} algo={a} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by learners
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass flex flex-col rounded-2xl p-6"
            >
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm text-foreground">"{t.quote}"</p>
              <footer className="mt-4">
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 text-center sm:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ background: "var(--gradient-radial-glow)" }}
          />
          <div className="relative">
            <Boxes className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to level up your DSA skills?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Create a free account to track progress, save favorites and build a
              learning streak.
            </p>
            <Button asChild size="lg" className="mt-8 shadow-glow">
              <Link to="/auth" search={{ mode: "signup" }}>
                Get started — it's free
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
