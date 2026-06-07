import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Deimos AI",
    short_name: "Deimos",
    description:
      "The parent AI company and innovation hub behind Luna AI Hub and the future Deimos intelligence ecosystem.",
    start_url: "/",
    display: "standalone",
    background_color: "#03040a",
    theme_color: "#03040a",
  };
}
