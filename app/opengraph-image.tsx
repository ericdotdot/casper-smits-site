import { ImageResponse } from "next/og";
import { hero, person, site } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${person.name} — ${person.title}`;

/**
 * The share card is typographic, in the site's own palette. Rendered at build
 * time, so it costs the visitor nothing and stays in step with profile.ts.
 * LinkedIn reads this as the preview image for the page.
 */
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
          background: "#f5f4ef",
          color: "#171a18",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 44, height: 2, background: "#306e4e" }} />
          <div
            style={{
              fontSize: 21,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#306e4e",
            }}
          >
            {person.title}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {/* Satori needs a single child per node unless display is set. */}
          <div style={{ fontSize: 62, lineHeight: 1.12, letterSpacing: -1.6 }}>
            {`${hero.headingLead} ${hero.headingAccent}`}
          </div>
          <div style={{ fontSize: 27, color: "#4b514c", lineHeight: 1.4 }}>
            {site.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #d9ddd9",
            paddingTop: 26,
            fontSize: 25,
          }}
        >
          <div>{person.name}</div>
          <div style={{ color: "#4b514c" }}>{site.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size,
  );
}
