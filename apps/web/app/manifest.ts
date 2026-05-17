import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GlowCart",
    short_name: "GlowCart",
    description: "AI-powered beauty marketplace.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff1f4",
    theme_color: "#fff1f4",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
