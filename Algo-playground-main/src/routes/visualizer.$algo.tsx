import { createFileRoute, Link, redirect, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Heart } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SortVisualizer } from "@/components/visualizer/SortVisualizer";
import { CodeViewer } from "@/components/visualizer/CodeViewer";
import { TutorPanel } from "@/components/visualizer/TutorPanel";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAlgorithm } from "@/lib/algorithms/catalog";
import { useAuth } from "@/hooks/use-auth";
import { recordView, toggleFavorite } from "@/lib/user-data.local";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { getSessionUser } from "@/lib/local-auth";

export const Route = createFileRoute("/visualizer/$algo")({
  ssr: false,
  beforeLoad: async () => {
    const user = getSessionUser();
    if (!user) {
      throw redirect({ to: "/auth", search: { mode: "login" } });
    }
  },
  component: VisualizerPage,
});

function VisualizerPage() {
  const { algo: slug } = useParams({ from: "/visualizer/$algo" });
  const algo = getAlgorithm(slug);
  const { user } = useAuth();
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    if (user && algo?.available) {
      recordView({ data: { slug } }).catch(() => {});
    }
  }, [user, slug, algo?.available]);

  const handleFavorite = async () => {
    if (!user) {
      toast.info("Sign in to save favorites.");
      return;
    }
    try {
      const res = await toggleFavorite({ data: { slug } });
      setFavorited(res.favorited);
      toast.success(res.favorited ? "Added to favorites." : "Removed from favorites.");
    } catch {
      toast.error("Could not update favorites.");
    }
  };

  if (!algo) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-2xl font-bold">Algorithm not found</h1>
          <Button asChild className="mt-6">
            <Link to="/algorithms">Browse algorithms</Link>
          </Button>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Link
          to="/algorithms"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All algorithms
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl font-bold tracking-tight">
                {algo.name}
              </h1>
              <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                {algo.category}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-muted-foreground">{algo.summary}</p>
          </div>
          <Button
            variant="outline"
            onClick={handleFavorite}
            className={cn(favorited && "border-primary/50 text-primary")}
          >
            <Heart className={cn("mr-2 h-4 w-4", favorited && "fill-current")} />
            {favorited ? "Saved" : "Save"}
          </Button>
        </div>

        {algo.available ? (
          <Tabs defaultValue="visualize" className="mt-8">
            <TabsList>
              <TabsTrigger value="visualize">Visualizer</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="tutor">Tutor</TabsTrigger>
            </TabsList>
            <TabsContent value="visualize" className="mt-6">
              <SortVisualizer slug={slug} />
            </TabsContent>
            <TabsContent value="code" className="mt-6">
              <CodeViewer slug={slug} />
            </TabsContent>
            <TabsContent value="tutor" className="mt-6">
              <TutorPanel algo={algo} />
            </TabsContent>
          </Tabs>
        ) : (
          <div className="mt-10 glass rounded-2xl p-10 text-center">
            <h2 className="font-display text-xl font-semibold">
              Interactive visualizer coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
              We're actively building the {algo.category.toLowerCase()} visualizers.
              In the meantime, explore the complexity reference below.
            </p>
            <div className="mt-8 text-left">
              <TutorPanel algo={algo} />
            </div>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
