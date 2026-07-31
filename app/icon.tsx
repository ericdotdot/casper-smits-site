import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Initials on the paper colour — the same mark the page opens with. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171a18",
          color: "#f5f4ef",
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        CS
      </div>
    ),
    size,
  );
}
