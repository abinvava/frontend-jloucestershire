import { ImageResponse } from "next/og";
import { emblemPaths, viewBoxes } from "@/components/logo-paths";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser-tab icon: the NALA horseman in gold on forest green, with rounded corners.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#475145", borderRadius: 8 }}>
        <svg viewBox={viewBoxes.emblem} width={18} height={24} fill="#b4a37e">
          {emblemPaths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
