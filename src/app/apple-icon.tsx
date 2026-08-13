import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B1F3A",
          borderRadius: 40,
        }}
      >
        <svg viewBox="0 0 512 512" width="132" height="132">
          <circle cx="186" cy="168" r="34" fill="#5580F0" />
          <path d="M168 218 h38 v168 l-19 18 -19 -15 z" fill="#5580F0" />
          <path d="M300 158 h54 L292 300 264 292 z" fill="#FFFFFF" />
          <path d="M268 292 L384 410 h-60 L246 336 z" fill="#2F5CE6" />
        </svg>
      </div>
    ),
    size
  );
}
