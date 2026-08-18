import { Link } from "@tanstack/react-router";
import { Binary } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2 ${className ?? ""}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/30 transition-transform group-hover:scale-105">
        <span
          className="absolute inset-0 rounded-xl opacity-60 blur-md"
          style={{ background: "var(--gradient-brand)" }}
        />
        <Binary className="relative h-5 w-5 text-primary-foreground" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        Algo<span className="text-gradient">Playground</span>
      </span>
    </Link>
  );
}
