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
          <button className="dialog-x" onClick={() => ref.current?.close()} aria-label="Fermer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <ol>{SERIES.rules.map((r, i) => <li key={i}>{r}</li>)}</ol>
      </dialog>
    </>
  );
}
