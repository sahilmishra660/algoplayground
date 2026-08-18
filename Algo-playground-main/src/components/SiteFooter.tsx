import { Logo } from "./Logo";
import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            An AI-powered interactive platform to learn data structures and
            algorithms through animation, step-by-step execution, and clear
            explanations.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Learn</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/algorithms" className="hover:text-foreground">
                Algorithms
              </Link>
            </li>
            <li>
              <Link to="/practice" className="hover:text-foreground">
                Practice mode
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-foreground">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Account</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/auth" search={{ mode: "login" }} className="hover:text-foreground">
                Log in
              </Link>
            </li>
            <li>
              <Link
                to="/auth"
                search={{ mode: "signup" }}
                className="hover:text-foreground"
              >
                Sign up
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AlgoPlayground. Built for learners &
        developers.
      </div>
    </footer>
  );
}
