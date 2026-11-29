// Photo slot manifest. Flip `present` to true once /public/images/about/NN.jpg exists.
// Until then every slot renders the placeholder card with its shot caption, so the
// build never 404s on a missing image. See docs/about-photo-shot-list.md.
export interface PhotoSlotMeta {
  n: number;
  present: boolean;
  shot: string;
  crop: string;
  alt: string;
  /** object-position for the photo, in percent */
  fx?: number;
  fy?: number;
  /** next/image priority (above-the-fold slot only) */
  priority?: boolean;
  /** next/image sizes hint matching the slot's rendered width */
  sizes?: string;
}

const SLOTS: PhotoSlotMeta[] = [
  { n: 1, present: true, shot: "Grindelwald bench: Harsh in colour, the valley and the Eiger redrawn in pencil.", crop: "5:6, composite (see .portfolio-assets/tools/compose.swift)", alt: "Harsh Solanki on a bench in Grindelwald, in colour against a pencil sketch of the Eiger and the valley", fx: 50, fy: 50, priority: true, sizes: "(max-width: 760px) 80vw, 32vw" },
  { n: 2, present: true, shot: "A Himalayan lake with the snow peaks reflected; the creature stands on the far bank.", crop: "3:2 landscape", alt: "A still Himalayan lake reflecting snow peaks and a line of trees", fy: 60, sizes: "(max-width: 760px) 100vw, 50vw" },
  { n: 3, present: false, shot: "A small detail from home: a doorway, a tea glass or a rooftop.", crop: "3:2", alt: "A detail from home in Dehradun", sizes: "(max-width: 760px) 100vw, 40vw" },
  { n: 4, present: false, shot: "Your desk with a notebook, rough sketches and a pen. A hand mid-sketch works well.", crop: "7:5, from above at 45 degrees, window light", alt: "A desk with sketches and a notebook", sizes: "(max-width: 760px) 100vw, 46vw" },
  { n: 5, present: false, shot: "You at a whiteboard mid-conversation, colleagues soft in the foreground.", crop: "7:5, eye level, talking or pointing", alt: "Harsh at a whiteboard with colleagues", sizes: "(max-width: 760px) 100vw, 46vw" },
  { n: 6, present: false, shot: "A Pune street you like: traffic, signage, trees, morning light.", crop: "7:5, 8-9 am or just after rain", alt: "A street in Pune", sizes: "(max-width: 760px) 100vw, 46vw" },
  { n: 7, present: false, shot: "You mid-conversation, hands moving, three-quarter view.", crop: "7:9 portrait", alt: "Harsh in conversation", sizes: "(max-width: 760px) 100vw, 40vw" },
  { n: 8, present: false, shot: "Something from your music: headphones, a record, or a playlist on screen.", crop: "3:4 portrait", alt: "Something from Harsh’s music", sizes: "(max-width: 760px) 70vw, 23vw" },
  { n: 9, present: true, shot: "Harsh with his badminton trophies, cut out over a hand-drawn court.", crop: "4:3 composite, subject at 61% so the 4:5 phone crop keeps him", alt: "Harsh holding two badminton trophies, cut out over a hand-drawn badminton court", fx: 56, sizes: "(max-width: 760px) 76vw, 32vw" },
  { n: 10, present: false, shot: "A cricket pitch or a bat in evening light.", crop: "1:1 square", alt: "A cricket pitch and bat in evening light", sizes: "(max-width: 760px) 70vw, 25vw" },
  { n: 11, present: false, shot: "A window seat, a road or a station from a trip you took.", crop: "16:10 wide", alt: "A window seat, road or station on a trip", sizes: "(max-width: 760px) 78vw, 42vw" },
  { n: 12, present: false, shot: "A second detail from the same trip: a ticket, a street sign or a view out of the window.", crop: "3:2", alt: "A second detail from a trip", sizes: "(max-width: 760px) 30vw, 12vw" },
  { n: 13, present: false, shot: "A quiet Pune street or skyline, unposed, morning light.", crop: "16:7 wide landscape", alt: "A quiet street in Pune", sizes: "100vw" },
];

export const PHOTOS = SLOTS;

export function photo(n: number): PhotoSlotMeta {
  return SLOTS[n - 1];
}

export function photoSrc(n: number): string {
  return `/images/about/${String(n).padStart(2, "0")}.jpg`;
}
