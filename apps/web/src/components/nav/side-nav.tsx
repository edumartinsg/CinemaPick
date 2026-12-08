"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { FIND_ACTION } from "@/config/brand";
import { SoonBadge } from "@/components/feature/soon-badge";
import { NAV_ITEMS, isActive, isLocked } from "./nav-items";

/**
 * Main navigation on laptops and desktops, shown from the lg breakpoint.
 * It stays in view while the page scrolls and keeps the main action one click away,
 * which a bottom bar cannot do on a wide screen.
 */
export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 flex-none flex-col gap-6 border-r border-line p-5 lg:flex">
      <Link href="/" aria-label="Home">
        <Logo />
      </Link>
      <ButtonLink href="/find" className="py-3.5">
        {FIND_ACTION}
      </ButtonLink>
      <nav aria-label="Main">
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            if (isLocked(item)) {
              return (
                <li key={item.href}>
                  <span
                    aria-disabled="true"
                    className="flex min-h-11 items-center justify-between rounded-xl px-3.5 text-sm text-mist opacity-70"
                  >
                    {item.label}
                    <SoonBadge />
                  </span>
                </li>
              );
            }
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm transition-colors ${
                    active ? "bg-plum font-bold text-cream" : "text-mist hover:bg-plum hover:text-cream"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
