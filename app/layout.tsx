import type { Metadata } from "next";
import { Inter, Jost, Source_Serif_4 } from "next/font/google";
import AppShell, { type NavSeason } from "@/components/AppShell";
import { SEASONS, getEpisode } from "@/data/series";
import "./globals.css";

const ui = Inter({ subsets: ["latin"], variable: "--font-ui" });
const display = Jost({ subsets: ["latin"], variable: "--font-display", weight: ["200", "300", "400"] });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Dissonance", template: "%s · Dissonance" },
  description: "Saisons, épisodes, arbres à choix et simulateur de la série Dissonance.",
  icons: { icon: "/embleme.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav: NavSeason[] = SEASONS.map((s) => ({
    number: s.number,
    slots: s.slots.map((slot) => ({
      number: slot.number,
      slug: slot.slug,
      title: slot.slug ? getEpisode(slot.slug)?.title ?? slot.title : slot.title,
    })),
  }));

  return (
    <html lang="fr" className={`${ui.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <AppShell nav={nav}>{children}</AppShell>
      </body>
    </html>
  );
}
