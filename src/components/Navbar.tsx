import Link from "next/link";
import { House, FolderKanban, UserRound, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-md">
        <Link
          href="/"
          className="text-xl font-bold tracking-wide text-white md:text-2xl"
        >
          NES
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-white/80 md:gap-8 md:text-base">
          <Link
            href="/"
            className="flex items-center gap-2 transition hover:text-[#FF958C]"
          >
            <House size={18} />
            Home
          </Link>

          <Link
            href="/projects"
            className="flex items-center gap-2 transition hover:text-[#FF958C]"
          >
            <FolderKanban size={18} />
            Projects
          </Link>

          <Link
            href="/about"
            className="flex items-center gap-2 transition hover:text-[#FF958C]"
          >
            <UserRound size={18} />
            About
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-2 transition hover:text-[#FF958C]"
          >
            <Mail size={18} />
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}