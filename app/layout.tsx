import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "./globals.css";
import Header from "../components/Header";
import FooterServer from "../components/FooterServer";

export const metadata: Metadata = {
  title: "Land Rover Defender Replacement Engines for Sale | JLR Engine Specialists",
  description:
    "Billericay JLR engine specialists. We rebuild, supply and fit, and source engines for every Defender, from the 2.2 Puma to the supercharged V8.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject attributes into <body> before React hydrates */}
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <Header />
        <div className="flex-1">{children}</div>
        <FooterServer />
      </body>
    </html>
  );
}