"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, isActive } from "./nav-items";

/**
 * Main navigation on phones and small tablets.
 * It reads the pathname so the active tab is always right, including after a deep link or a refresh.
 * From the lg breakpoint the side bar takes over, so this bar is hidden.
 */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 flex border-t border-line bg-plum pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      {NAV_ITEMS.filter((item) => item.inBottomBar).map((item) => {
        const active = isActive(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-1 items-center justify-center text-xs ${
              active ? "font-bold text-cream shadow-[inset_0_3px_0_var(--color-brand)]" : "text-mist"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
