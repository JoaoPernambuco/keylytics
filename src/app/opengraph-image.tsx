import { ImageResponse } from "next/og";

export const alt = "Keylytics — Transformamos procesos en resultados.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0B1F3A 0%, #132C4E 55%, #1B3893 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg viewBox="0 0 512 512" width="72" height="72">
            <circle cx="178" cy="150" r="40" fill="#FFFFFF" />
            <path d="M156 212 h44 v206 l-22 22 -22 -18 z" fill="#5580F0" />
            <path d="M304 132 h64 L290 300 258 292 z" fill="#FFFFFF" />
            <path d="M262 290 L398 434 h-72 L236 344 z" fill="#2F5CE6" />
          </svg>
          <span style={{ color: "#FFFFFF", fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            KEYLYTICS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            Transformamos procesos en resultados.
          </div>
          <div style={{ color: "#C4D0E0", fontSize: 32, maxWidth: 900, lineHeight: 1.3 }}>
            Automatización, sistemas a medida y dashboards para PyMEs.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ height: 8, width: 8, borderRadius: 8, background: "#5580F0" }} />
          <span style={{ color: "#93A6C2", fontSize: 26 }}>keylytics.com.ar</span>
        </div>
      </div>
    ),
    size
  );
}
