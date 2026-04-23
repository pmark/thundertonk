export type Release = {
  title: string;
  type: "Single" | "EP" | "Album" | "Live";
  date: string;
  cover: string;
  description: string;
  href: string;
};

// Editable placeholder releases. Dates use ISO format for predictable sorting.
export const releases: Release[] = [
  {
    title: "Blacktop Revival",
    type: "EP",
    date: "2026-03-14",
    cover: "/images/release-blacktop.png",
    description:
      "Five songs of highway rhythm, harmonica haze, and chorus-first country rock.",
    href: "https://thundertonk.bandcamp.com",
  },
  {
    title: "Amp Dust",
    type: "Single",
    date: "2025-10-03",
    cover: "/images/release-amp-dust.png",
    description:
      "A lean blues rocker built around a slide hook, handclaps, and a blown-speaker chorus.",
    href: "https://thundertonk.bandcamp.com",
  },
  {
    title: "Live at Mile Marker 12",
    type: "Live",
    date: "2025-05-22",
    cover: "/images/release-mile-marker.png",
    description:
      "A raw room recording from the first tour, kept loose and loud.",
    href: "https://thundertonk.bandcamp.com",
  },
];
