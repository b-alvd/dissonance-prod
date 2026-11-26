"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import FormatDialog from "./FormatDialog";

export interface NavSeason {
  number: number;
  slots: { number: number; slug?: string; title?: string }[];
}

const SUBPAGES = [
  { path: "/resume", label: "Résumé et univers" },
  { path: "/personnages", label: "Personnages" },
  { path: "/direction", label: "Direction artistique" },
  { path: "/scenes", label: "Scènes" },
  { path: "/arbre", label: "Arbre à choix" },
];

export default function AppShell({ nav, children }: { nav: NavSeason[]; children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  // La simulation s'affiche en plein écran, sans barre latérale.
  if (path.endsWith("/jouer")) return <>{children}</>;

  const activeSlug = path.startsWith("/episode/") ? path.split("/")[2] : undefined;

  return (
    <div className="app">
      <div className="mbar">
        <button className="btn btn-ghost btn-sm" onClick={() => setOpen(true)} aria-label="Menu">Menu</button>
        <Link href="/" className="side-brand">
          <Image src="/embleme.png" alt="" width={22} height={22} />
          <span>DISSONANCE</span>
        </Link>
      </div>
      {open && <div className="side-veil" onClick={() => setOpen(false)} />}

      <aside className={`side${open ? " open" : ""}`}>
        <Link href="/" className="side-brand">
          <Image src="/embleme.png" alt="" width={26} height={26} priority />
          <span>DISSONANCE</span>
        </Link>
        <Link href="/" className={`nav-item${path === "/" ? " on" : ""}`}>Accueil</Link>

        {nav.map((season) => (
          <div className="side-group" key={season.number}>
            <div className="side-title">Saison {season.number}</div>
            {season.slots.map((slot) => {
              const num = String(slot.number).padStart(2, "0");
              if (!slot.slug) {
                return (
                  <div key={slot.number} className="nav-item off">
                    <span className="num">{num}</span>À écrire
                  </div>
                );
              }
              const base = `/episode/${slot.slug}`;
              const active = slot.slug === activeSlug;
              return (
                <div key={slot.number}>
                  <Link href={base} className={`nav-item${active && path === base ? " on" : ""}`}>
                    <span className="num">{num}</span>{slot.title}
                  </Link>
                  {active && (
                    <>
                      <div className="nav-sub">
                        {SUBPAGES.map((p) => {
                          const href = base + p.path;
                          const on = path === href || path.startsWith(href + "/");
                          return <Link key={p.path} href={href} className={`nav-item${on ? " on" : ""}`}>{p.label}</Link>;
                        })}
                      </div>
                      <div className="side-play">
                        <Link href={`${base}/jouer`} className="btn btn-red" style={{ width: "100%" }}>Jouer l&apos;épisode</Link>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        <div className="side-foot">
          <FormatDialog />
        </div>
      </aside>

      <main className="main">{children}</main>
    </div>
  );
}
