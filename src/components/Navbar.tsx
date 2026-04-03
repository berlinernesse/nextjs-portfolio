import Link from "next/link";
import { House, FolderKanban, UserRound, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-6 py-4 backdrop-blur-md">
        <div className="text-xl font-bold tracking-wide">NES</div>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/" className="flex items-center gap-2 transition hover:text-[#EF3054]">
            <House size={18} />
            Home
          </Link>

          <Link
            href="/projects"
            className="flex items-center gap-2 transition hover:text-[#EF3054]"
          >
            <FolderKanban size={18} />
            Projects
          </Link>

          <Link href="/about" className="flex items-center gap-2 transition hover:text-[#EF3054]">
            <UserRound size={18} />
            About
          </Link>

          <Link href="/contact" className="flex items-center gap-2 transition hover:text-[#EF3054]">
            <Mail size={18} />
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}