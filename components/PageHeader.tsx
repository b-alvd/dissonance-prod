import Link from "next/link";
import type { Episode } from "@/lib/types";

export default function PageHeader({
  ep,
  title,
  lead,
  actions,
}: {
  ep: Episode;
  title?: string;
  lead?: string;
  actions?: React.ReactNode;
}) {
  const num = String(ep.number).padStart(2, "0");
  return (
    <header className="page-head">
      <div>
        <div className="crumb">
          Saison {ep.season} · {title ? <Link href={`/episode/${ep.slug}`}>{num} {ep.title}</Link> : `Épisode ${num}`}
        </div>
        <h1 className="h1">{title ?? ep.title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </header>
  );
}
