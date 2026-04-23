export type NewsItem = {
  title: string;
  date: string;
  summary: string;
};

// Editable placeholder news. Blog/news detail pages can be added later.
export const news: NewsItem[] = [
  {
    title: "Blacktop Revival is out now",
    date: "2026-03-14",
    summary:
      "The new EP is live on Bandcamp with five road-tested songs from the winter sessions.",
  },
  {
    title: "Summer dates announced",
    date: "2026-02-20",
    summary:
      "Thundertonk heads south and west this summer with festival stops and a few loud club nights.",
  },
  {
    title: "Studio dispatch",
    date: "2026-01-09",
    summary:
      "A batch of new tunes is taking shape around lap steel, gang vocals, and the heaviest drums yet.",
  },
];
