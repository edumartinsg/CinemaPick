import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { APP_DESCRIPTION, APP_NAME } from "@/config/brand";

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: APP_DESCRIPTION,
  icons: { apple: "/icons/apple-touch-icon.png" },
  appleWebApp: {
    capable: true,
    title: APP_NAME,
    statusBarStyle: "black-translucent",
  },
};

/**
 * Colours the browser bar and the phone status area to match the page, and lets the layout
 * extend under notches. Without it an installed app shows a white strip above a dark screen.
 */
export const viewport: Viewport = {
  themeColor: "#110816",
  colorScheme: "dark",
  viewportFit: "cover",
};

/**
 * The root only provides the page surface and the safe area. Each route group decides its own
 * width, so phones, tablets and desktops each get a layout that suits them.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <div className="flex min-h-dvh w-full flex-col bg-night pt-[env(safe-area-inset-top)]">{children}</div>
      </body>
    </html>
  );
}
