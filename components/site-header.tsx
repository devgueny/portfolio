import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="container-main">
      <div className="flex h-[76px] items-center justify-between border-b border-[var(--border)]">
        <Link href="/" className="text-[17px] font-semibold tracking-tight">
          evgueny<span className="font-medium">.page</span>
        </Link>

        <nav className="flex items-center gap-6 text-[13px]">
          <Link
            href="/#projects"
            className="transition-colors hover:text-black"
          >
            Projects
          </Link>

          <Link href="/#about" className="transition-colors hover:text-black">
            About
          </Link>

          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-1 transition-colors hover:text-black"
          >
            Contact
            <ArrowUpRight size={13} />
          </a>
        </nav>
      </div>
    </header>
  );
}
