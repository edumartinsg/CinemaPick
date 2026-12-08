import type { ReactNode } from "react";
import { BottomNav } from "@/components/nav/bottom-nav";
import { SideNav } from "@/components/nav/side-nav";

/**
 * Screens that live under the main navigation. Flow screens sit outside this group on purpose.
 * Phones get a bottom bar, laptops get a side bar, and the content column widens with the screen.
 */
export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex flex-1">
        <SideNav />
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col lg:max-w-5xl">{children}</div>
        </main>
      </div>
      <BottomNav />
    </>
  );
}
