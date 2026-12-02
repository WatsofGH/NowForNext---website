import type { Metadata } from "next";
import "./globals.css"; // Your Tailwind styles
import { preload } from "react-dom";
import LoadingScreen from "@/components/ui/loading-screen";
import {
  INTRO_FALLBACK_FRAMES,
  OUTRO_FALLBACK_FRAME,
} from "@/config/fallback-frames";

export const metadata: Metadata = {
  title: "NowForNext",
  description: "Now For Next",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Worst-case fallback images (see config/fallback-frames.ts). Preloading
  // them from the HTML head means they are requested before the JS and the
  // page's other images, so they are already there if the 8s cap is hit.
  [...INTRO_FALLBACK_FRAMES, OUTRO_FALLBACK_FRAME].forEach((f) =>
    preload(f.src, { as: "image", fetchPriority: "high" }),
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LoadingScreen />
        {/* Nav or Header goes here if it appears on every page */}
        <main suppressHydrationWarning>{children}</main>
        {/* Footer goes here */}
      </body>
    </html>
  );
}
