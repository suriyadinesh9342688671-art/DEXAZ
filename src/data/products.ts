export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  mrp: number;
  discountedPrice: number;
  discountPercent: number;
  packInfo: string;
  image: string;
}

type CategorySeed = {
  category: string;
  count: number;
  base: number;
};

const categorySeeds: CategorySeed[] = [
  { category: "One Sound Collection", count: 11, base: 70 },
  { category: "Bijili Line", count: 6, base: 60 },
  { category: "Ground Chakkar Series", count: 10, base: 120 },
  { category: "Flower Pot Set", count: 10, base: 140 },
  { category: "Wala Garland Range", count: 9, base: 95 },
  { category: "Bomb Selection", count: 7, base: 150 },
  { category: "Sky Rocket Collection", count: 8, base: 180 },
  { category: "Sparkler Sticks", count: 20, base: 55 },
  { category: "Pencil Sparkling Variety", count: 6, base: 130 },
  { category: "Sky Night Celebration", count: 12, base: 240 },
  { category: "Repeating Multi Shot", count: 10, base: 350 },
  { category: "Night Fancy Celebration", count: 12, base: 200 },
  { category: "Match Accessories", count: 7, base: 90 },
  { category: "Paper Cracker Set", count: 6, base: 160 },
  { category: "Toy Blaster Line", count: 6, base: 180 },
  { category: "New Arrival Showcase", count: 8, base: 260 },
  { category: "Combo Pack Range", count: 10, base: 650 },
  { category: "Gift Box Collection", count: 8, base: 900 },
];

const nameTokens = [
  "Nova",
  "Orbit",
  "Comet",
  "Pulse",
  "Flash",
  "Prism",
  "Meteor",
  "Blaze",
  "Twist",
  "Arc",
  "Vibe",
  "Lumen",
];

const packTokens = ["5 pcs", "10 pcs", "1 box", "2 boxes", "1 pack", "starter kit"];
const descriptionTokens = [
  "Demo burst profile with balanced spark spread.",
  "Placeholder festive unit designed for sample catalog layout.",
  "Prototype item for enquiry flow and quantity testing.",
  "Fictional premium variant used for UI presentation only.",
  "Sample performance description for card readability.",
];

const referenceImages = [
  "https://abicracker.com/storage/files/root17/classic-bomb.jpg",
  "https://abicracker.com/storage/files/root17/digital-bomb.jpg",
  "https://abicracker.com/storage/files/root17/discowheel.jpg",
  "https://abicracker.com/storage/files/root17/red-bijili-100pcs.jpg",
  "https://abicracker.com/storage/files/root17/stripped-bijjili.jpg",
  "https://abicracker.com/storage/files/root17/color-cone-vanitha.png",
  "https://abicracker.com/storage/files/root17/10cm-green.jpg",
  "https://abicracker.com/storage/files/root17/12cm-electric.jpg",
  "https://abicracker.com/storage/files/root17/12cm-red.jpg",
  "https://abicracker.com/storage/files/root17/15cm-color.jpg",
  "https://abicracker.com/storage/files/root17/15cm-greeen.jpg",
  "https://abicracker.com/storage/files/root17/30cm-red.jpg",
  "https://abicracker.com/storage/files/root17/30cm-gren.jpg",
  "https://abicracker.com/storage/files/root17/sky-lantern.jpg",
  "https://abicracker.com/storage/files/root17/mega-laptop-match.jpg",
  "https://abicracker.com/storage/files/root17/royal-match.jpg",
  "https://abicracker.com/storage/files/root17/anchor.jpeg",
  "https://abicracker.com/storage/files/root17/ultra-torch-pencil.jpg",
  "https://abicracker.com/storage/files/root17/chocolate-chakkar.jpg",
  "https://abicracker.com/storage/files/root17/magic-shower.jpg",
  "https://abicracker.com/storage/files/root17/peacock-shower.jpg",
  "https://abicracker.com/storage/files/root17/bada-peacock.jpeg",
  "https://abicracker.com/storage/files/root17/kinder-joy.jpg",
  "https://abicracker.com/storage/files/root17/samosa_1.jpg",
  "https://abicracker.com/storage/files/root17/mini-siren.jpeg",
  "https://abicracker.com/storage/files/root17/18-item.jpeg",
  "https://abicracker.com/storage/files/root17/25-item.jpeg",
  "https://abicracker.com/storage/files/root17/35-item.jpeg",
  "https://abicracker.com/storage/files/root17/3000-combo.jpeg",
  "https://abicracker.com/storage/files/root17/5000combo.jpeg",
];

export const initialProducts: Product[] = categorySeeds.flatMap((seed, categoryIndex) => {
  return Array.from({ length: seed.count }, (_, itemIndex) => {
    const id = categorySeeds
      .slice(0, categoryIndex)
      .reduce((sum, item) => sum + item.count, 0) + itemIndex + 1;

    const name = `${nameTokens[(itemIndex + categoryIndex) % nameTokens.length]} Series ${String(itemIndex + 1).padStart(2, "0")}`;
    const mrp = seed.base + itemIndex * (seed.base < 200 ? 18 : 75);
    const discountPercent = 80;
    const discountedPrice = Number((mrp * 0.2).toFixed(2));

    return {
      id,
      name,
      description: descriptionTokens[(itemIndex + categoryIndex) % descriptionTokens.length],
      category: seed.category,
      mrp,
      discountedPrice,
      discountPercent,
      packInfo: packTokens[(itemIndex + 2) % packTokens.length],
      image: referenceImages[id % referenceImages.length],
    };
  });
});

export function getCategories(items: Product[]): string[] {
  return Array.from(new Set(items.map((item) => item.category)));
}
