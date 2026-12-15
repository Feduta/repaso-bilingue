import type { companions } from "./catalog";

export const companionSprites: Record<(typeof companions)[number]["id"], { src: string; width: number; height: number }> = {
  dragon: { src: "/images/games/dragon-progress.webp", width: 640, height: 640 },
  "water-creature": { src: "/images/star-shop/rooms/water-cave/sleep.webp", width: 512, height: 342 },
  kitten: { src: "/images/characters/kitten-room.webp", width: 1281, height: 1228 },
  unicorn: { src: "/images/characters/unicorn-room.webp", width: 1290, height: 1219 },
  fairy: { src: "/images/characters/fairy-room.webp", width: 1265, height: 1244 },
  fox: { src: "/images/characters/fox-room.webp", width: 1275, height: 1233 },
  dog: { src: "/images/characters/dog-room.webp", width: 1287, height: 1222 },
  dino: { src: "/images/characters/dino-room.webp", width: 1300, height: 1209 },
  griffin: { src: "/images/characters/griffin-room.webp", width: 1288, height: 1221 },
  panda: { src: "/images/characters/panda-room.webp", width: 1288, height: 1221 },
};

export const legacyCompanionImages: Record<string, string> = {
  puppy: "/images/vocabulary/english/english-2-b1-s00/animals/puppy.webp",
  rabbit: "/images/vocabulary/english/english-2-b1-s00/animals/rabbit.webp",
  parrot: "/images/vocabulary/english/english-2-b1-s00/animals/parrot.webp",
  hamster: "/images/vocabulary/english/english-2-b1-s00/animals/hamster.webp",
};
