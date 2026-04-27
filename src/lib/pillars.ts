export interface Pillar {
  number: number;
  slug: string;
  title: string;
  catchphrase: string;
  body: string;
  rules: string[];
  closing: string;
  background: "black" | "wood" | "wine" | "bordeaux" | "cherry" | "olive";
  image: string;
}

export const pillars: Pillar[] = [
  {
    number: 1,
    slug: "light",
    title: "LIGHT",
    catchphrase: "Light is a decision. Never an accident.",
    body: "One strong source beats five average ones. Shadow is not the absence of light — it is its sharpest tool. A neon flicker, an orange wash, a green pulse: color light rewrites reality. The frame begins where the bulb is placed.",
    rules: [
      "Choose one dominant source. Let everything else fall into shadow.",
      "Treat color gels as wardrobe, not effect.",
      "If the light is flat, the photo is dead.",
    ],
    closing: "Light decides what is remembered.",
    background: "black",
    image: "/images/pillars/light-placeholder.svg",
  },
  {
    number: 2,
    slug: "decors",
    title: "DECORS",
    catchphrase: "The location is a character.",
    body: "An unexpected room, a corridor that smells of rain, a velvet booth at 3 a.m. — the location must have weight and identity. Contrast between place and outfit creates the most memorable shots. A couture dress in a garage. A silk slip on a hotel balcony. The friction is the picture.",
    rules: [
      "Scout the place before the model. Geography precedes choreography.",
      "Push contrast: rough place, refined wardrobe, or the inverse.",
      "Never let the background be only a background.",
    ],
    closing: "Where she stands tells half the story.",
    background: "wood",
    image: "/images/pillars/decors-placeholder.svg",
  },
  {
    number: 3,
    slug: "skin",
    title: "SKIN",
    catchphrase: "Skin is the witness.",
    body: "Radiance over perfection. We do not erase texture, we sculpt it. A freckle, a fine line, a goosebump in cold air — these are the proofs that the body is real. Over-retouching kills desire. Light, oil, water, and breath do the work the retoucher cannot.",
    rules: [
      "Light first. Oil second. Retouch last and least.",
      "Keep pores. Keep moles. Keep the body's signature.",
      "Glow is built on set, not in post.",
    ],
    closing: "The truer the skin, the deeper the frame.",
    background: "wine",
    image: "/images/pillars/skin-placeholder.svg",
  },
  {
    number: 4,
    slug: "water",
    title: "WATER",
    catchphrase: "Water is the element of intimacy.",
    body: "It softens what is hard. It reflects what is hidden. A drop on the collarbone, the surface of a bath, wine catching the light — water builds a private world the viewer was never meant to enter. It is the easiest way to bring tension into the frame.",
    rules: [
      "Use water to reveal, not to decorate.",
      "Light hits liquid differently. Shoot for the reflection.",
      "Wet skin is loud. Frame tight.",
    ],
    closing: "What is wet, watches back.",
    background: "bordeaux",
    image: "/images/pillars/water-placeholder.svg",
  },
  {
    number: 5,
    slug: "desire",
    title: "DESIRE",
    catchphrase: "Desire is never shown. It is felt.",
    body: "The most powerful element on set is the tension between camera and subject. Not the pose, not the wardrobe, not the wall behind her. The eye that almost looks. The mouth that almost speaks. The half-second before. Suggestion is louder than statement.",
    rules: [
      "Subtract. Always subtract.",
      "Hold the frame one breath longer than feels safe.",
      "If it explains, it is too much.",
    ],
    closing: "Desire is the silence between two frames.",
    background: "cherry",
    image: "/images/pillars/desire-placeholder.svg",
  },
  {
    number: 6,
    slug: "staging",
    title: "STAGING",
    catchphrase: "We do not pose. We direct.",
    body: "She is not posed. She is directed. We give her a verb, a memory, a person to think about. The body answers the brief without translation. Direction replaces instruction. The set becomes a stage, the camera becomes the audience that does not exist.",
    rules: [
      "Give a story before a position.",
      "Speak in verbs. 'Wait', 'remember', 'forget'.",
      "Trust the actress. She knows the room better than you.",
    ],
    closing: "Direct her, never decorate her.",
    background: "black",
    image: "/images/pillars/staging-placeholder.svg",
  },
  {
    number: 7,
    slug: "portraits",
    title: "PORTRAITS",
    catchphrase: "The face tells the story the body starts.",
    body: "After the wide shot, the close one. The portrait is the punctuation. A jaw, an eyelash, the corner of a smile that has not arrived yet. Nothing else in the frame. No shoulder, no horizon. The face holds the entire scene by itself.",
    rules: [
      "Cut close. Closer than feels comfortable.",
      "Light the eyes first. Everything else is decoration.",
      "Wait for the second expression. Never the first.",
    ],
    closing: "A portrait is a sentence read twice.",
    background: "wood",
    image: "/images/pillars/portraits-placeholder.svg",
  },
  {
    number: 8,
    slug: "shadows",
    title: "SHADOWS",
    catchphrase: "What you hide is as powerful as what you show.",
    body: "Darkness is a creative tool, not a fallback. A black band across the eyes. A shoulder dissolving into the wall. A leg cut by a bar of light. The hidden part is what the viewer keeps imagining after the image is gone.",
    rules: [
      "Cut the frame with hard shadow. Be brutal.",
      "Black is a color. Use it like one.",
      "Reveal one element. Bury the rest.",
    ],
    closing: "Shadow remembers longer than light.",
    background: "black",
    image: "/images/pillars/shadows-placeholder.svg",
  },
  {
    number: 9,
    slug: "colors",
    title: "COLORS",
    catchphrase: "Color is mood.",
    body: "Each shoot has a palette before it has a wardrobe. Bordeaux and bronze for tension. Olive and ivory for stillness. Champagne and shadow for late evenings. Three colors, never more. The picture remembers the palette long after it forgets the pose.",
    rules: [
      "Decide three colors before anything else.",
      "Wardrobe, walls, and props inherit the palette.",
      "If it does not belong, it leaves the frame.",
    ],
    closing: "Limit the palette. Expand the feeling.",
    background: "olive",
    image: "/images/pillars/colors-placeholder.svg",
  },
  {
    number: 10,
    slug: "focus",
    title: "FOCUS",
    catchphrase: "Focus is a sentence. Blur is a whisper.",
    body: "What is sharp and what is soft is a storytelling choice, never a technical one. A blurred hand in front of a clear face. A focused glass while the room dissolves. Focus tells the eye where to land, and where to drift. It is the grammar of the photograph.",
    rules: [
      "Focus on the meaning, not the closest object.",
      "Use the lens wide open. Commit to one plane.",
      "Soft is not a mistake. Soft is a choice.",
    ],
    closing: "What is sharp is what is said.",
    background: "wine",
    image: "/images/pillars/focus-placeholder.svg",
  },
  {
    number: 11,
    slug: "point-of-view",
    title: "POINT OF VIEW",
    catchphrase: "Angle changes everything.",
    body: "The same body shot from below is power. From above, it is intimacy. Through a doorway, it is a secret. Through a mirror, it is a confession. The angle is not where the photographer stands — it is where the viewer is invited to stand.",
    rules: [
      "Move the camera before you move the model.",
      "Shoot through something: a door, a glass, a curtain.",
      "Low for power. High for fragility. Eye level is the rarest.",
    ],
    closing: "The angle is the invitation.",
    background: "bordeaux",
    image: "/images/pillars/point-of-view-placeholder.svg",
  },
  {
    number: 12,
    slug: "in-studio",
    title: "IN STUDIO",
    catchphrase: "The studio is where the aesthetic is most pure.",
    body: "Controlled environment. Full creative mastery. No wind, no traffic, no unexpected sun. Only the light we chose, the wall we painted, the mood we built. The studio is the laboratory of the ADMARA image — where ideas are tested before they are taken outside.",
    rules: [
      "In studio, every variable is your decision. Own all of them.",
      "Build the set before the model arrives.",
      "If the studio image fails, the location image will too.",
    ],
    closing: "Master the room. Then leave it.",
    background: "black",
    image: "/images/pillars/in-studio-placeholder.svg",
  },
];

export function getPillarBySlug(slug: string): Pillar | undefined {
  return pillars.find((p) => p.slug === slug);
}

export function getPillarByNumber(number: number): Pillar | undefined {
  return pillars.find((p) => p.number === number);
}
