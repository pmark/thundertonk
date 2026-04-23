export type Show = {
  date: string;
  venue: string;
  city: string;
  region: string;
  notes?: string;
  ticketUrl?: string;
};

// Editable placeholder shows. Leave this array empty to display the no-shows state.
export const shows: Show[] = [
  {
    date: "2026-06-12",
    venue: "The Copper Rail",
    city: "Austin",
    region: "TX",
    notes: "With The Switchgrass Union",
    ticketUrl: "https://example.com/tickets/copper-rail",
  },
  {
    date: "2026-07-18",
    venue: "Juniper Moon Festival",
    city: "Asheville",
    region: "NC",
    notes: "Main field, sunset slot",
    ticketUrl: "https://example.com/tickets/juniper-moon",
  },
  {
    date: "2026-08-07",
    venue: "High Desert Social Club",
    city: "Santa Fe",
    region: "NM",
    notes: "All ages",
    ticketUrl: "https://example.com/tickets/high-desert",
  },
];
