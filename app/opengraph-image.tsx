import { ImageResponse } from "next/og";

export const alt =
  "AItihasika — Step into history. Talk to it. Learn from it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4ECD8",
          color: "#2C1810",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          borderLeft: "8px solid #A0522D",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#A0522D",
            fontStyle: "italic",
            letterSpacing: "0.04em",
          }}
        >
          ऐतिहासिक · AItihasika
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Step into history.
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              fontStyle: "italic",
              color: "#A0522D",
            }}
          >
            Talk to it. Learn from it.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#3D2817",
              marginTop: 32,
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            AI mentors and immersive scenes, built for UPSC aspirants.
          </div>
        </div>

        <div
          style={{
            fontSize: 18,
            color: "#8B7355",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
          }}
        >
          aitihasika · est. 2026 · made in india
        </div>
      </div>
    ),
    { ...size },
  );
}
