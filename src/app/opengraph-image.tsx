import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.roleLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#0a0a0a",
          color: "#f2f2f2",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            color: "#22d472",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>{profile.institution}</span>
          <span>·</span>
          <span>CSE (AI/ML) {profile.graduationYear}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 800, letterSpacing: "-0.04em" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: "28px", color: "#22d472" }}>
            {profile.roleLine}
          </div>
          <div style={{ fontSize: "24px", color: "#a1a1aa", maxWidth: "900px" }}>
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #212121",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#6b6b6b",
          }}
        >
          <span>{profile.contacts.github.value}</span>
          <span>{profile.contacts.email.value}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
