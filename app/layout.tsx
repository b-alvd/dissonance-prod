import type { Metadata } from "next";
import { Montserrat, Source_Serif_4 } from "next/font/google";
import AppShell, { type NavEpisode } from "@/components/AppShell";
import { EPISODES } from "@/data/series";
import "./globals.css";

// Style ZorAnim : Montserrat partout, sauf le texte de l'épisode.
const ui = Montserrat({ subsets: ["latin"], variable: "--font-ui" });
const display = Montserrat({ subsets: ["latin"], variable: "--font-display" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Dissonance", template: "%s · Dissonance" },
  description: "Saisons, épisodes, arbres à choix et simulateur de la série Dissonance.",
  icons: { icon: "/embleme.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const episodes: NavEpisode[] = EPISODES.map((e) => ({ slug: e.slug, title: e.title }));

  return (
    <html lang="fr" className={`${ui.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <AppShell episodes={episodes}>{children}</AppShell>
      </body>
    </html>
  );
}
