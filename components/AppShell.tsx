"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoTitre from "@/public/logo-titre.png";
import zoranim from "@/public/zoranim.png";
import FormatDialog from "./FormatDialog";

export interface NavEpisode {
  slug: string;
  title: string;
}

/** Barre de navigation du haut, au style ZorAnim. */
export default function AppShell({ episodes, children }: { episodes: NavEpisode[]; children: React.ReactNode }) {
  const path = usePathname();

  // La simulation s'affiche en plein écran, sans barre.
  if (path.endsWith("/jouer")) return <>{children}</>;

  return (
    <>
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Dissonance, accueil">
          <span className="wordmark"><Image src={logoTitre} alt="" sizes="424px" priority /></span>
        </Link>
        <nav className="tnav">
          <Link href="/" className={`tlink${path === "/" ? " on" : ""}`}>Accueil</Link>
          {episodes.map((e) => {
            const href = `/episode/${e.slug}`;
            const on = path === href || path.startsWith(href + "/");
            return <Link key={e.slug} href={href} className={`tlink${on ? " on" : ""}`}>{e.title}</Link>;
          })}
        </nav>
        <div className="tright">
          <FormatDialog />
          <span className="made" title="Une production ZorAnim">
            <Image src={zoranim} alt="Une production ZorAnim" sizes="98px" />
          </span>
        </div>
      </header>
      <main className="main">{children}</main>
    </>
  );
}
