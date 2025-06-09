import { Link } from "@inertiajs/react";
import { Route, Slash } from "lucide-react";

function Navigation() {
  return (
    <nav className="hidden items-center gap-5 text-sm md:flex lg:gap-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-lg font-semibold md:text-base"
      >
        <Route className="h-6 w-6" />
        <span className="sr-only">PlotMyCourse</span>
      </Link>

      <div className="flex items-center">
        <Slash className="h-4 w-4 -rotate-12 text-slate-300" />
        <span>TODO: ORG SELECT</span>
        <Slash className="h-4 w-4 -rotate-12 text-slate-300" />
      </div>

      <Link href="#" className="desktop-link">
        Courses
      </Link>

      <Link href="#" className="desktop-link">
        Difficulties
      </Link>

      <Link href="#" className="desktop-link">
        Statuses
      </Link>

      <Link href="#" className="desktop-link">
        Access Levels
      </Link>
    </nav>
  );
}

export default Navigation;
