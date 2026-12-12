"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const TABS = [
  { path: "", label: "Vue d'ensemble" },
  { path: "/resume", label: "Résumé" },
  { path: "/personnages", label: "Personnages" },
  { path: "/direction", label: "Direction artistique" },
  { path: "/scenes", label: "Scènes" },
  { path: "/arbre", label: "Arbre à choix" },
];

/** Les onglets d'un épisode, soulignés en rouge comme sur ZorAnim. */
export default function EpisodeTabs({ slug }: { slug: string }) {
  const path = usePathname();
  const base = `/episode/${slug}`;
  const list = useRef<HTMLElement>(null);
  // Sur téléphone, l'onglet actif reste visible dans la rangée qui défile.
  useEffect(() => {
    list.current?.querySelector(".tab.on")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [path]);
  return (
    <div className="tabs">
      <nav className="tabs-list" ref={list}>
        {TABS.map((t) => {
          const href = base + t.path;
          const on = t.path ? path === href || path.startsWith(href + "/") : path === base;
          return <Link key={t.label} href={href} className={`tab${on ? " on" : ""}`}>{t.label}</Link>;
        })}
      </nav>
      <Link href={`${base}/jouer`} className="btn btn-red btn-sm tabs-play">Jouer l&apos;épisode</Link>
    </div>
  );
}
