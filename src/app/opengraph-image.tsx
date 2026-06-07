import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#03040a",
          color: "#f8fafc",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
          backgroundImage:
            "linear-gradient(120deg, rgba(103,232,249,.18), transparent 38%), linear-gradient(300deg, rgba(167,139,250,.18), transparent 44%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              border: "2px solid rgba(103,232,249,.75)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#67e8f9",
              fontSize: 34,
            }}
          >
            D
          </div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>Deimos AI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 700, maxWidth: 920 }}>
            The Intelligence Layer for Tomorrow
          </div>
          <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.45, maxWidth: 900, color: "#cbd5e1" }}>
            Building the Future Intelligence Ecosystem, starting with Luna AI Hub.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
