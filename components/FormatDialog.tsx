"use client";

import { useRef } from "react";
import { SERIES } from "@/data/format";

/** Le bouton « Format de la série » de la barre du haut, et la fenêtre qui s'ouvre. */
export default function FormatDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="btn-format" onClick={() => ref.current?.showModal()}>
        Format<span className="hide-sm"> de la série</span>
      </button>
      <dialog ref={ref} className="dialog" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <div className="panel-head">
          <span className="h2">Format de la série</span>
          <button className="btn btn-ghost btn-sm" onClick={() => ref.current?.close()}>Fermer</button>
        </div>
        <ol>{SERIES.rules.map((r, i) => <li key={i}>{r}</li>)}</ol>
      </dialog>
    </>
  );
}
