import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site-config";

export const runtime = "edge";
export const alt = "CONTAGEM, quantos animais foram abatidos hoje";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f1712",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 64 }}>
          <svg width="220" height="220" viewBox="0 0 192 192">
            <rect width="192" height="192" rx="34" fill="#16201a" />
            <g transform="translate(96 96)">
              <path
                d="M0,-79 C-57,-46 -57,29 0,77 C57,29 57,-46 0,-79 Z"
                fill="none"
                stroke="#8fc47f"
                strokeWidth="9"
              />
              <path d="M0,-52 L0,58" stroke="#8fc47f" strokeWidth="6" />
              <path d="M0,-30 L-21,-9 M0,-30 L21,-9" stroke="#8fc47f" strokeWidth="5" />
              <path d="M0,6 L-24,28 M0,6 L24,28" stroke="#8fc47f" strokeWidth="5" />
              <circle cx="0" cy="66" r="10" fill="#e2373d" />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 30,
                letterSpacing: 4,
                color: "#8fc47f",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              {SITE_NAME}
            </div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 700,
                color: "#eef0e4",
                lineHeight: 1.1,
                maxWidth: 640,
              }}
            >
              Quantos animais foram abatidos hoje.
            </div>
            <div
              style={{
                fontSize: 26,
                color: "#a3b0a0",
                marginTop: 22,
              }}
            >
              Veganismo, dados e um caminho sem julgamento
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
