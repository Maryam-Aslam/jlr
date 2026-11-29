import type { Metadata } from "next";

import "@fontsource/albert-sans/400.css";
import "@fontsource/albert-sans/500.css";
import "./globals.css";
import "@fontsource/newsreader/600.css";
import "@fontsource/newsreader/600-italic.css";
import "@fontsource/albert-sans/600.css";

export const metadata: Metadata = {
  title: "Land Rover Defender Replacement Engines for Sale | JLR Engine Specialists",
  description:
    "Billericay JLR engine specialists. We rebuild, supply and fit, and source engines for every Defender, from the 2.2 Puma to the supercharged V8.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
