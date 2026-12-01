import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen que aparece al compartir el enlace en WhatsApp, LinkedIn, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f1f3f0",
          backgroundImage:
            "linear-gradient(#cfd6dc 1px, transparent 1px), linear-gradient(90deg, #cfd6dc 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          color: "#13233a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 24 24">
            <path d="M3.5 5 L12 19.5 L20.5 5" fill="none" stroke="#13233a" strokeWidth="2.6" />
            <circle cx="12" cy="19.5" r="2.4" fill="#ef5b1f" />
          </svg>
          <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: 2 }}>{site.name}</span>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.05, maxWidth: 960 }}>
          {site.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#55616e" }}>
          Medellín y Valle de Aburrá · Proyecto demostrativo
        </div>
      </div>
    ),
    size,
  );
}
