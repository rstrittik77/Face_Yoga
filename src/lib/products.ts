export type Program = {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  priceDisplay: string;
};

export const programs: Program[] = [
  {
    id: "beginners-glow-program",
    name: "Beginners Glow Program",
    description:
      "22 simple exercises in a guided daily routine, ideal for face yoga beginners and busy schedules.",
    priceInr: 3500,
    priceDisplay: "₹3,500",
  },
  {
    id: "advanced-glow-program",
    name: "Advanced Glow Program",
    description:
      "A complete advanced practice with deeper sculpting routines and bonus massage techniques.",
    priceInr: 6500,
    priceDisplay: "₹6,500",
  },
  {
    id: "one-on-one-session",
    name: "One-on-One Session with Ankita",
    description:
      "Live personalized consultation with a customized routine and access to your recorded session.",
    priceInr: 15000,
    priceDisplay: "₹15,000",
  },
  {
    id: "face-massage-program",
    name: "Face & Neck Massage Program",
    description:
      "Guided massage for full face and neck using hands and optional Gua Sha for visible de-puffing.",
    priceInr: 2499,
    priceDisplay: "₹2,499",
  },
  {
    id: "glow-package",
    name: "Complete Glow Package",
    description:
      "Best-value bundle: Beginners + Advanced + Massage Program in one complete transformation package.",
    priceInr: 9999,
    priceDisplay: "₹9,999",
  },
];

export function getProgramById(programId: string) {
  return programs.find((program) => program.id === programId);
}
