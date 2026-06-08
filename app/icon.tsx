import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Dealer logo (/images/dealer/frontDealer.jpg) not in repo; branded fallback icon. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#cc0000",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: 20,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        H
      </div>
    ),
    size,
  );
}
