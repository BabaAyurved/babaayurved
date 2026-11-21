/**
 * The individual practices inside the three daily rituals, one page each at
 * /rituals/<ritual>/<step>. Shared by the homepage cards and the step pages.
 *
 * Copy rules in force (see content/rituals.ts): describe what to do and when, never
 * what a practice treats. The `shortSummary` lines are kept here but are deliberately
 * not shown on the step pages, because several of them state effects.
 */

export type StepMode = "morning" | "evening" | "rasayana";

export interface RitualStep {
  id: string;
  practice: string;
  sanskrit: string;
  term: string;
  shortSummary: string;
  classicalText: string;
  actionGuidance: string;
  timing: string;
  vesselOrTool: string;
  tag: string;
}

export const morningSteps: readonly RitualStep[] = [
  {
    id: "ushapan",
    practice: "Warm Water on Waking",
    sanskrit: "उषःपान",
    term: "Ushapan",
    shortSummary: "Warm, ionized water consumed immediately upon opening the eyes at dawn to stimulate natural peristalsis.",
    classicalText: "Charaka Samhita, Sutrasthana Ch. 5",
    actionGuidance: "Drink 250–500ml of warm water stored in a pure brass or copper vessel overnight. Sip while seated unhurriedly.",
    timing: "05:30 – 06:30 AM (Brahma Muhurta)",
    vesselOrTool: "Pure brass or tamra (copper) lota",
    tag: "Internal Cleansing",
  },
  {
    id: "jihwa",
    practice: "Tongue Scraping",
    sanskrit: "जिह्वा निर्लेखन",
    term: "Jihwa Nirlekhana",
    shortSummary: "Clearing nocturnal digestive biofilm (ama) before it can be reabsorbed into the system.",
    classicalText: "Sushruta Samhita, Chikitsasthana Ch. 24",
    actionGuidance: "Gently glide a smooth copper scraper from the root of the tongue to the tip 7 to 14 times without pressing harshly.",
    timing: "Directly after waking",
    vesselOrTool: "Pure curved copper or silver scraper",
    tag: "Oral Hygiene",
  },
  {
    id: "kavala",
    practice: "Oil Pulling & Gargle",
    sanskrit: "कवल धारण",
    term: "Kavala / Gandusha",
    shortSummary: "Holding and swishing cold-pressed botanical oil to nourish teeth roots and clarify sensory channels.",
    classicalText: "Charaka Samhita, Sutrasthana 5:78",
    actionGuidance: "Take one tablespoon of warm cold-pressed black sesame (tila) taila. Swish gently between teeth for 3–5 minutes until thin and milky.",
    timing: "Post-tongue cleansing",
    vesselOrTool: "Cold-pressed Tila Taila or Arimedadi Taila",
    tag: "Sensory Clarification",
  },
  {
    id: "danta",
    practice: "Astringent Tooth Cleansing",
    sanskrit: "दन्त धावन",
    term: "Danta Dhavana",
    shortSummary: "Cleansing the teeth with bitter and astringent herbal churnas to fortify oral enamel.",
    classicalText: "Ashtanga Hridaya, Sutrasthana Ch. 2",
    actionGuidance: "Brush with herbal tooth powders containing Babool bark, Neem, Clove, and Saindhava salt to protect oral flora.",
    timing: "Morning ritual completion",
    vesselOrTool: "Classical Kashaya tooth powder or neem twig",
    tag: "Gum Fortification",
  },
  {
    id: "abhyanga",
    practice: "Rhythmic Warm Oil Bath",
    sanskrit: "अभ्यङ्ग एवं स्नान",
    term: "Abhyanga & Snana",
    shortSummary: "Grounding the nervous system with warm medicinal oil before the morning bath.",
    classicalText: "Charaka Samhita, Sutrasthana 5:88",
    actionGuidance: "Apply warm botanical oil in long strokes over limbs and circular motions over joints. Allow 15 minutes before warm water bath.",
    timing: "Prior to breakfast",
    vesselOrTool: "Warm Dhanwantharam or Sesame Taila",
    tag: "Longevity & Agni",
  },
];

export const eveningSteps: readonly RitualStep[] = [
  {
    id: "laghu-ahara",
    practice: "Light, Early Dinner",
    sanskrit: "लघु आहार",
    term: "Laghu Ahara",
    shortSummary: "A warm, digestible meal consumed before or near sunset to avoid nocturnal digestive burden.",
    classicalText: "Charaka Samhita, Chikitsasthana",
    actionGuidance: "Easily digestible khichari, spiced lentil soups, or steamed vegetables. Avoid raw, heavy, or curd-based foods at night.",
    timing: "06:30 – 07:30 PM",
    vesselOrTool: "Warm earthen or brass katori",
    tag: "Metabolic Peace",
  },
  {
    id: "padabhyanga",
    practice: "Warm Foot Massage",
    sanskrit: "पादाभ्यङ्ग",
    term: "Padabhyanga",
    shortSummary: "Massaging warm herbal oil into the soles to draw excess mental heat downward and calm Vata.",
    classicalText: "Sushruta Samhita, Chikitsasthana",
    actionGuidance: "Warm a few drops of Ksheerabala or sesame oil. Rub firmly into the arch, balls, and pads of the feet for 5 minutes.",
    timing: "30 minutes before sleep",
    vesselOrTool: "Warm Ksheerabala Taila & bronze bowl",
    tag: "Deep Somatic Calm",
  },
  {
    id: "soumya-paana",
    practice: "Warm Calming Infusion",
    sanskrit: "सौम्य कषाय",
    term: "Soumya Kashayam",
    shortSummary: "A small cup of warm spiced milk or herbal infusion to settle restless thoughts.",
    classicalText: "Bhavaprakasha Nighantu",
    actionGuidance: "Boil milk or water with a pinch of nutmeg (jaiphal), green cardamom, and ashwagandha to settle restless thoughts.",
    timing: "Pre-bedtime",
    vesselOrTool: "Warm brass or ceramic mug",
    tag: "Ojas Nourishment",
  },
  {
    id: "nidra",
    practice: "Unhurried Rest",
    sanskrit: "निद्रा",
    term: "Nidra",
    shortSummary: "Entering slumber in complete darkness to rebuild ojas and tissue vitality.",
    classicalText: "Charaka Samhita, Sutrasthana 21:35",
    actionGuidance: "Darken sleeping quarters completely, disconnect from artificial screens, and sleep facing east or south.",
    timing: "By 10:00 PM (Kapha cycle)",
    vesselOrTool: "Clean natural fiber bedding",
    tag: "Cellular Rejuvenation",
  },
];

export const rasayanaSteps: readonly RitualStep[] = [
  {
    id: "amalaki-rasayana",
    practice: "Wild Amalaki Awaleha",
    sanskrit: "आमलकी रसायन",
    term: "Amalaki",
    shortSummary: "Prime classical Rasayana fruit, cooling Pitta while preserving cellular longevity and ascorbic vitality.",
    classicalText: "Charaka Samhita, Chikitsasthana 1:1",
    actionGuidance: "Consume 1 teaspoon at sunrise with lukewarm mountain spring water or raw forest honey to fortify metabolic immunity.",
    timing: "Sunrise / Dawn",
    vesselOrTool: "Silver or wooden spoon",
    tag: "Ascorbic Vitality",
  },
  {
    id: "ashwagandha-rasayana",
    practice: "Vindhya Ashwagandha",
    sanskrit: "अश्वगन्धा चूर्ण",
    term: "Ashwagandha",
    shortSummary: "Wild-harvested roots traditionally compounded to fortify Ojas, ground restless Vata, and support physical endurance.",
    classicalText: "Charaka Samhita, Chikitsasthana",
    actionGuidance: "Mix 1 sachet into warm grass-fed cow's milk or nut milk before evening meditation or sleep.",
    timing: "Post-workout or Dusk",
    vesselOrTool: "Warm milk & brass tumbler",
    tag: "Cellular Stamina",
  },
  {
    id: "triphala-rasayana",
    practice: "Three Sacred Fruits",
    sanskrit: "त्रिफला चूर्ण",
    term: "Triphala",
    shortSummary: "Haritaki, Bibhitaki, and Amalaki compounded in classical balance to harmonize digestion and gently detoxify tissues.",
    classicalText: "Sushruta Samhita, Sutrasthana 38",
    actionGuidance: "Take 2 capsules or 1/2 tsp churna with warm water before sleep for nightly cellular reset and whole-body vitality.",
    timing: "Pre-bedtime",
    vesselOrTool: "Copper or earthen water vessel",
    tag: "Tridoshic Balance",
  },
  {
    id: "brahmi-rasayana",
    practice: "Medhya Brahmi Ghrita",
    sanskrit: "ब्राह्मी घृत",
    term: "Brahmi",
    shortSummary: "Classical Medhya rasayana celebrated in Charaka Samhita for cognitive tranquility, sharp focus, and mental equilibrium.",
    classicalText: "Charaka Samhita, Sharirasthana",
    actionGuidance: "Consume 1 capsule or 1/2 tsp warm infused ghrita upon morning meditation to sharpen neural recall and calm mental chatter.",
    timing: "Morning meditation",
    vesselOrTool: "Warm water or pure A2 Ghee",
    tag: "Cognitive Radiance",
  },
];

export const ritualSteps: Record<StepMode, readonly RitualStep[]> = {
  morning: morningSteps,
  evening: eveningSteps,
  rasayana: rasayanaSteps,
};

/** Order the rituals run in across the day; used for "continue to the next ritual". */
export const stepModes: readonly StepMode[] = ["morning", "evening", "rasayana"];

export const isStepMode = (value: string): value is StepMode => value in ritualSteps;

export const stepHref = (mode: StepMode, stepId: string) => `/rituals/${mode}/${stepId}`;

/** Look a step up by its URL parts. Returns its neighbours within the same ritual. */
export function getStep(mode: string, stepId: string) {
  if (!isStepMode(mode)) return undefined;
  const steps = ritualSteps[mode];
  const index = steps.findIndex((step) => step.id === stepId);
  if (index < 0) return undefined;
  return {
    mode,
    steps,
    step: steps[index],
    index,
    prev: index > 0 ? steps[index - 1] : null,
    next: index < steps.length - 1 ? steps[index + 1] : null,
  };
}

/** Every /rituals/<ritual>/<step> pair, for static generation. */
export const allStepParams = () =>
  stepModes.flatMap((mode) => ritualSteps[mode].map((step) => ({ slug: mode, step: step.id })));
