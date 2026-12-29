import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Icône de l'onglet : le O de logo-titre.png, recadré (embleme.webp, animé, pèse 30 Mo). */
export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public/logo-titre.png"), "base64");
  return new ImageResponse(
    <div style={{ width: 64, height: 64, display: "flex", position: "relative", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${logo}`} alt="" width={840} height={280} style={{ position: "absolute", left: -326, top: -108 }} />
    </div>,
    size,
  );
}
