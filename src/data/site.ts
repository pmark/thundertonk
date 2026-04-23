export type SocialLink = {
  label: string;
  href: string;
};

export const site = {
  name: "Thundertonk",
  tagline: "Country rock grit, blues rock smoke, and road-worn harmonies.",
  description:
    "Thundertonk is a country rock and blues rock band built for late-night rooms, festival fields, and long drives home.",
  contactEmail: "booking@thundertonk.example",
  formAction: "",
  bandcampEmbedUrl:
    "https://bandcamp.com/EmbeddedPlayer/album=1234567890/size=large/bgcol=18181b/linkcol=f59e0b/tracklist=false/transparent=true/",
  spotifyPlaceholderUrl: "",
  socials: [
    { label: "Instagram", href: "https://instagram.com/thundertonk" },
    { label: "YouTube", href: "https://youtube.com/@thundertonk" },
    { label: "Bandcamp", href: "https://thundertonk.bandcamp.com" },
  ] satisfies SocialLink[],
};
