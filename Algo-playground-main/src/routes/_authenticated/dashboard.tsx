import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Flame, Heart, TrendingUp, Trophy } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AlgorithmCard } from "@/components/AlgorithmCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { getDashboardData } from "@/lib/user-data.local";
import { algorithms, getAlgorithm } from "@/lib/algorithms/catalog";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="glass rounded-2xl p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
        {icon}
      </span>
      <div className="mt-4 font-display text-3xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => getDashboardData(),
  });

  const name =
    (user?.user_metadata?.display_name as string) ||
    user?.email?.split("@")[0] ||
    "there";

  const recentAlgos = (data?.recent ?? [])
    .map(getAlgorithm)
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const favoriteAlgos = (data?.favorites ?? [])
    .map(getAlgorithm)
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Welcome back, <span className="text-gradient">{name}</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here's your learning snapshot.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-36 rounded-2xl" />
            ))
          ) : (
            <>
              <StatCard
                icon={<Flame className="h-5 w-5" />}
                label="Day learning streak"
                value={data?.streak ?? 0}
              />
              <StatCard
                icon={<TrendingUp className="h-5 w-5" />}
                label="Algorithms started"
                value={data?.startedCount ?? 0}
              />
              <StatCard
                icon={<Trophy className="h-5 w-5" />}
                label="Completed"
                value={data?.completedCount ?? 0}
              />
              <StatCard
                icon={<Heart className="h-5 w-5" />}
                label="Favorites"
                value={data?.favorites.length ?? 0}
              />
            </>
          )}
        </div>

        {/* Recently viewed */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">Recently viewed</h2>
          {isLoading ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-2xl" />
              ))}
            </div>
          ) : recentAlgos.length ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recentAlgos.map((a, i) => (
                <AlgorithmCard key={a.slug} algo={a} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-4 glass rounded-2xl p-8 text-center text-muted-foreground">
              You haven't viewed any algorithms yet.{" "}
              <Link to="/algorithms" className="text-primary hover:underline">
                Start exploring →
              </Link>
            </div>
          )}
        </section>

        {/* Favorites */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">Favorites</h2>
          {favoriteAlgos.length ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteAlgos.map((a, i) => (
                <AlgorithmCard key={a.slug} algo={a} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-4 glass rounded-2xl p-8 text-center text-muted-foreground">
              Save algorithms with the heart button to find them here.
            </div>
          )}
        </section>

        {/* Suggested */}
        <section className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Keep learning</h2>
            <Button asChild variant="ghost">
              <Link to="/algorithms">Browse all</Link>
            </Button>
          </div>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {algorithms
              .filter((a) => a.available)
              .slice(0, 3)
              .map((a, i) => (
                <AlgorithmCard key={a.slug} algo={a} index={i} />
              ))}
          </div>
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}
