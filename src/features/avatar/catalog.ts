export const companions = [
  { id: "dragon", name: "Chispitas", description: "Un dragón lleno de magia", image: "/images/homepage/my-little-friend-dragon.webp" },
  { id: "water-creature", name: "La Criatura del Agua", description: "Water Creature", image: "/images/characters/water-creature-updated.webp" },
  { id: "kitten", name: "El Gatito", description: "Kitten", image: "/images/characters/kitten.webp" },
  { id: "fairy", name: "El Hada", description: "Fairy", image: "/images/characters/fairy.webp" },
  { id: "fox", name: "El Zorrito", description: "Fox", image: "/images/characters/fox.webp" },
  { id: "panda", name: "El Panda", description: "Panda", image: "/images/characters/panda.webp" },
  { id: "unicorn", name: "El Unicornio", description: "Unicorn", image: "/images/characters/unicorn.webp" },
  { id: "dog", name: "El Perro", description: "Dog", image: "/images/characters/dog.webp" },
  { id: "griffin", name: "El Grifo", description: "Griffin", image: "/images/characters/griffin.webp" },
  { id: "dino", name: "El Dino", description: "Dino", image: "/images/characters/dino.webp" },
] as const;

export const AVAILABLE_COMPANION_IDS: readonly string[] = companions.map((friend) => friend.id);
