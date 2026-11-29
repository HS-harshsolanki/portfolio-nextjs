import type { StageName } from "../data";

/**
 * Hotspot geometry MEASURED on helix-design-thinking-framework.png (2000 x 713).
 * Circle centres (px): x 509, 673, 837, 1000, 1164, 1328, 1491; y 483; radius about 65px.
 * Stored as percentages of the image. The numbered marker sits on the circle rim (up and left of centre)
 * so it never covers the stage name printed in the image.
 */
const IMG_W = 2000;
const IMG_H = 713;
const R = 65;
const CY = 483;
const CX = [509, 673, 837, 1000, 1164, 1328, 1491];
const RIM = R * 0.72;
export const SPOTS = CX.map((cx) => ({
  x: +(((cx - RIM) / IMG_W) * 100).toFixed(2),
  y: +(((CY - RIM) / IMG_H) * 100).toFixed(2),
}));

export interface StageCardData {
  title: string;
  guidance: string;
  methods: [string, string, string];
}
/** Verbatim from the Helix Apply design thinking page. Initiate and Mobilize have no card. */
export const CARDS: Partial<Record<StageName, StageCardData>> = {
  Empathize: {
    title: "Start by empathizing with users",
    guidance:
      "You will have already determined the scope of the product and mobilized your team. Now it's time to build empathy for your users to deeply understand their needs and challenges. Embed sustainability into your information gathering to make caring for the planet a key priority.",
    methods: ["Reframe the brief", "User interviews", "Current state ecosystem"],
  },
  Define: {
    title: "Define the problem",
    guidance:
      "Build upon your research and turn the insights into a problem statement and vision of what you want to achieve. This will help you prioritize challenges and focus on what is most important to users.",
    methods: ["Personas", "Influence for behaviour change", "Problem or needs statement"],
  },
  Ideate: {
    title: "Ideate solutions",
    guidance:
      "Bring the team together to investigate ways to creatively solve the problem. Use your ideas to explore possible journeys, identify new features and better understand technical and sustainability considerations.",
    methods: ["How might we?", "Experience based roadmaps", "Future scenario"],
  },
  Prototype: {
    title: "Build quick prototypes",
    guidance:
      "These are inexpensive models of what you want to build, and can be as simple as a paper sketch. The goal is to explore what works and what doesn't. Define what you want to learn from your prototype before you enter the Test stage.",
    methods: ["Paper or whiteboard prototypes", "Storyboard", "Roleplaying"],
  },
  Test: {
    title: "Test your ideas",
    guidance:
      "Try your prototypes with users to find out what needs refining or improving. This isn't the final phase of the process. Use the testing insights to iterate on the previous stages, then test again to validate the changes. This can be repeated, as needed.",
    methods: ["Surveys", "Lab usability testing", "Focus groups"],
  },
};

/** Method chips that jump to the Methods section (the two that appear in its four-method grid). */
export const JUMP_METHODS = ["Reframe the brief", "Influence for behaviour change"] as const;

export { IMG_W, IMG_H };
