import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getSessionUser } from "@/lib/local-auth";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const user = getSessionUser();
    if (!user) {
      throw redirect({ to: "/auth", search: { mode: "login" } });
    }
    return { user };
  },
  component: () => <Outlet />,
});
