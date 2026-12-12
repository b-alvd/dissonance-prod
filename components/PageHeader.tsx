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
  const where = `Saison ${ep.season}, épisode ${ep.number}`;
  return (
    <header className="page-head">
      <div>
        <div className="crumb">
          {title ? <><Link href={`/episode/${ep.slug}`}>{ep.title}</Link><i /> {where}</> : where}
        </div>
        <h1 className="h1">{title ?? ep.title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </header>
  );
}
