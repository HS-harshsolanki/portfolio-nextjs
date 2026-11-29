/** Data for section 04. The writer samples are hand-written for this page; no model is called. */

export type Tone = "warm" | "professional" | "luxury" | "concise";

export const TONES: { id: Tone; label: string }[] = [
  { id: "warm", label: "Warm" },
  { id: "professional", label: "Professional" },
  { id: "luxury", label: "Luxury" },
  { id: "concise", label: "Concise" },
];

export const SAMPLE_OUT: Record<Tone, { title: string; description: string }> = {
  warm: {
    title: "Bright East-Facing 2 BHK Home in Baner, Pune",
    description:
      "Welcome to a cheerful 2 BHK apartment in Baner, Pune, set on the 5th floor of a 12-storey building. The East-facing home covers 1,100 sq ft and comes semi-furnished, so you can move in and make it your own. You get two bathrooms, a balcony and covered parking for your car. The building is only 3 years old and has a lift, a gym and power backup. Come and see whether it feels like home for you and your family.",
  },
  professional: {
    title: "2 BHK Semi-Furnished Apartment in Baner, Pune",
    description:
      "This 2 BHK apartment is located in Baner, Pune, on the fifth floor of a twelve-storey building. It has a built-up area of 1,100 sq ft, an East-facing orientation and semi-furnished interiors. The property includes two bathrooms, one balcony and a covered parking space. The building is three years old and offers a lift, a gym and power backup. Interested buyers are invited to request the owner's contact details through the platform.",
  },
  luxury: {
    title: "Elevated East-Facing Residence on the Fifth Floor, Baner",
    description:
      "Rise above Baner in this refined 2 BHK residence, set on the fifth of twelve floors in the heart of Pune. Spanning 1,100 sq ft and facing East, the home is semi-furnished and ready for your own finishing touches. Two bathrooms and a private balcony add everyday ease, while covered parking keeps your car close at hand. Barely three years old, the building brings a lift, a gym and power backup into daily life. It is an address that quietly says you have arrived.",
  },
  concise: {
    title: "2 BHK, 1,100 sq ft, East-Facing, Baner, Pune",
    description:
      "Semi-furnished 2 BHK apartment in Baner, Pune, with 1,100 sq ft built-up area, facing East, on the 5th floor of a 12-storey building that is 3 years old. Two bathrooms, one balcony and covered parking. Amenities: lift, gym and power backup.",
  },
};

export const STEPS = [
  { id: "type", label: "What type?", note: "Apartment or penthouse. One tap." },
  { id: "where", label: "Where is it?", note: "City, locality, and a pin on the map." },
  { id: "more", label: "Tell us more", note: "Size, floor, furnishing, parking, amenities." },
  { id: "photos", label: "Add photos", note: "Up to ten. A counter shows how many you have." },
  { id: "price", label: "Set your price", note: "Title, price, and the AI writer if you want it." },
  { id: "review", label: "Review and publish", note: "Everything on one screen, checked before it goes live." },
] as const;

export type StepMock =
  | { kind: "fields"; rows: { label: string; value?: string; chips?: string[]; picked?: number }[] }
  | { kind: "photos"; filled: number; total: number }
  | { kind: "review"; title: string; facts: string[] };

/** Sample screens for each step, using the same example home as the writer demo. */
export const STEP_MOCKS: Record<(typeof STEPS)[number]["id"], StepMock> = {
  type: { kind: "fields", rows: [
      { label: "Listing for", chips: ["Sale", "Rent"], picked: 0 },
      { label: "Property type", chips: ["Apartment", "Independent house", "Villa", "Plot"], picked: 0 },
    ],
  },
  where: {
    kind: "fields",
    rows: [
      { label: "City", value: "Pune" },
      { label: "Locality", value: "Baner" },
      { label: "Map pin", value: "Placed on the building" },
    ],
  },
  more: {
    kind: "fields",
    rows: [
      { label: "Size", value: "2 BHK, 1,100 sq ft" },
      { label: "Floor", value: "5th of 12" },
      { label: "Furnishing", chips: ["Unfurnished", "Semi", "Full"], picked: 1 },
      { label: "Amenities", chips: ["Lift", "Gym", "Power backup", "Parking"], picked: 0 },
    ],
  },
  photos: { kind: "photos", filled: 6, total: 10 },
  price: {
    kind: "fields",
    rows: [
      { label: "Title", value: SAMPLE_OUT.professional.title },
      { label: "Price", value: "Set by the owner" },
      { label: "Description", chips: ["Write it myself", "Draft with AI"], picked: 1 },
    ],
  },
  review: {
    kind: "review",
    title: SAMPLE_OUT.professional.title,
    facts: ["Baner, Pune", "1,100 sq ft", "East-facing", "6 photos"],
  },
};

export const DECISIONS = [
  {
    id: "steps",
    title: "Six steps, not one long form",
    decision: "Break posting into six short steps with a draft that saves as you go.",
    rejected: "A single long form, or a fullscreen flow with ten steps.",
    cost: "More screens to design, and every step needs its own sensible default.",
  },
  {
    id: "writer",
    title: "AI drafts, the owner publishes",
    decision: "The writer offers four tones from the facts the owner entered. It never adds details or a price, and nothing goes live without the owner.",
    rejected: "Publishing generated copy automatically.",
    cost: "One extra tap for the owner, in return for text they stand behind.",
  },
  {
    id: "score",
    title: "A score from rules, not a model verdict",
    decision: "Six visible dimensions add up to 100, and each suggestion shows the points it is worth.",
    rejected: "Asking a model to rate the listing.",
    cost: "The rules need maintaining, but an owner can see exactly why a score moved.",
  },
] as const;
