export type BandMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

// Editable placeholder content. Replace names, roles, images, and bios with the real lineup.
export const members: BandMember[] = [
  {
    name: "Mara Vale",
    role: "Lead vocals, rhythm guitar",
    image: "/images/member-mara.png",
    bio: "Mara writes dust-road hooks with a preacher's timing and a barroom rasp, steering the band from slow-burn ballads to floorboard stompers.",
  },
  {
    name: "Cal Rourke",
    role: "Lead guitar, lap steel",
    image: "/images/member-cal.png",
    bio: "Cal brings the blues heat: glass-slide lines, lean Telecaster riffs, and solos that keep one boot in Nashville and one in the swamp.",
  },
  {
    name: "June Mercer",
    role: "Bass, backing vocals",
    image: "/images/member-june.png",
    bio: "June locks the low end to the kick drum and wraps the choruses in close harmony, giving every song its highway pulse.",
  },
  {
    name: "Otis Bell",
    role: "Drums, percussion",
    image: "/images/member-otis.png",
    bio: "Otis plays with a pocket built for roadhouses: cracked snare hits, train-beat momentum, and just enough thunder.",
  },
];
