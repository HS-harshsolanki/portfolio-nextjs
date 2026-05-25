import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#000000",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <p
          style={{
            color: "#6E6E73",
            fontSize: 18,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            margin: "0 0 20px 0",
          }}
        >
          Design Lead · Enterprise UX
        </p>
        <h1
          style={{
            color: "#FFFFFF",
            fontSize: 80,
            fontWeight: 200,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            margin: "0 0 24px 0",
          }}
        >
          Harsh
          <br />
          Solanki
        </h1>
        <p
          style={{
            color: "#AEAEB2",
            fontSize: 20,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          13 years · Fleet, Payments, Compliance · Pune
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
