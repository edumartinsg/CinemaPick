import type { MetadataRoute } from "next";
import { APP_DESCRIPTION, APP_NAME } from "@/config/brand";

/**
 * Makes the web app installable from the browser to the home screen, with its own window and icon.
 * This is the first step toward a mobile presence. It costs nothing, ships with the web deploy
 * and lets real people use the product on a phone long before a native app exists.
 * The maskable icon has extra padding so Android can crop it into any shape without cutting the mark.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#110816",
    theme_color: "#110816",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
