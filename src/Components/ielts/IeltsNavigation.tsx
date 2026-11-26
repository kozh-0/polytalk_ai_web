"use client";

import { Link, usePathname } from "@/i18n/config";
import { ieltsSections } from "./sections";

export default function IeltsNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="IELTS"
      className="sticky top-24 z-10 rounded-3xl border border-white/80 bg-linear-to-br from-white/75 via-white/45 to-sky-100/60 p-2 shadow-lg shadow-sky-950/10 ring-1 ring-sky-900/5 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-2 gap-1 sm:grid-cols-4 md:grid-cols-1">
        {ieltsSections.map(({ slug, title }) => {
          const href = `/ielts/${slug}`;
          const isActive = pathname === href;

          return (
            <li key={slug}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="block rounded-2xl border border-transparent px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-sky-600 aria-[current=page]:border-white/90 aria-[current=page]:bg-white/80 aria-[current=page]:text-sky-900 md:text-left"
              >
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
