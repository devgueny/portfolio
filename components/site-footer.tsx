import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ModeToggle } from "./theme/mode-toggle";

export function SiteFooter() {
  return (
    <footer className="container-main mt-24">
      <div className="section-divider flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">
            evgueny<span className="">.page</span>
          </p>
          <p className="mt-1 text-xs">My high school portfolio.</p>
        </div>

        <div className="flex gap-5 text-xs items-center justify-center">
          <Link href="/#projects" className="hover:text-black">
            Projects
          </Link>

          <a
            href="https://github.com/devgueny"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-black"
          >
            GitHub <ArrowUpRight size={12} />
          </a>

          <ModeToggle />
        </div>
      </div>
    </footer>
  );
}
