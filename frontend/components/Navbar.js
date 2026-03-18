import Link from "next/link";
import { Search } from "lucide-react";

export default function Navbar({ searchTerm, onSearchChange }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/caterers" className="inline-flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 font-extrabold text-white">
            C
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900">CaterersNearMe</span>
        </Link>

        <div className="relative hidden w-full max-w-md md:block">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search caterers by name"
            className="soft-input pl-9"
            aria-label="Search caterers"
          />
        </div>
      </div>
    </header>
  );
}
