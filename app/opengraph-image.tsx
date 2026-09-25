import { ImageResponse } from "next/og";
export const alt =
  "Ricardo Rocha Alves — Full Stack Developer. Strong backend foundations. Modern frontend execution.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "66px 70px",
        background: "#f6f6f3",
        color: "#252525",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
        }}
      >
        <span>FULL STACK DEVELOPER</span>
        <span>BRAZIL · REMOTE</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 106, letterSpacing: -7, lineHeight: 1 }}>
          RICARDO ALVES
        </span>
        <span style={{ fontSize: 30, color: "#71716a", marginTop: 25 }}>
          Strong backend foundations. Modern frontend execution.
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #ccc",
          paddingTop: 25,
          fontSize: 19,
        }}
      >
        <span>React / Next.js / Node.js / TypeScript</span>
        <span>Available for roles & projects ↗</span>
      </div>
    </div>,
    size,
  );
}
