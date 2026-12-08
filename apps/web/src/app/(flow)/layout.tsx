import type { ReactNode } from "react";

/**
 * Focused flows such as onboarding, the wizard and results hide the navigation to keep attention on one task.
 * The column is centred and capped, so a form never stretches across a wide monitor.
 */
export default function FlowLayout({ children }: { children: ReactNode }) {
  return <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col">{children}</main>;
}
