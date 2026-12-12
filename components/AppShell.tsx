"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
          <Image className="brand-word" src="/wordmark-nav.png" alt="" width={697} height={48} unoptimized priority />
          <Image className="brand-mark" src="/embleme-nav.png" alt="" width={109} height={96} unoptimized priority />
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
            <Image src="/zoranim-nav.png" alt="Une production ZorAnim" width={540} height={144} unoptimized />
          </span>
        </div>
      </header>
      <main className="main">{children}</main>
    </>
  );
}
