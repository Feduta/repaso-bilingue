import { getBook, units, type World } from "@/features/curriculum/catalog";

export type WorksheetWord = {
  id: string;
  word: string;
  translation: string;
  image?: string;
};

export const worksheetUnits = units.map((unit) => ({
  ...unit,
  world: getBook(unit.bookId).world,
}));

export const subjects: { id: World; label: string; icon: string }[] = [
  { id: "englishworld", label: "Inglés", icon: "🔤" },
  { id: "scienceworld", label: "Ciencias", icon: "🔬" },
  { id: "socialscienceworld", label: "Ciencias Sociales", icon: "🌎" },
];

export const activities = [
  { id: "pictures", label: "Emparejar imágenes", description: "Une cada imagen con su palabra." },
  { id: "letters", label: "Completar letras", description: "Escribe las letras que faltan." },
  { id: "names", label: "Escribir nombres de imágenes", description: "Escribe la palabra en inglés." },
  { id: "translation", label: "Inglés y español", description: "Une las palabras y sus traducciones." },
  { id: "geography", label: "Ordenar letras", description: "Ordena las letras para escribir cada palabra." },
  { id: "spelling", label: "Elegir la ortografía correcta", description: "Marca la palabra bien escrita." },
] as const;

export type Activity = (typeof activities)[number]["id"];

export function searchKey(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function unitWords(unit: (typeof worksheetUnits)[number], subsection: string): WorksheetWord[] {
  return unit.vocabulary.flatMap((entry, index) =>
    !subsection || entry.subsection === subsection
      ? [{ id: `${unit.id}-${index}`, word: entry.word, translation: entry.translation, ...(entry.image ? { image: entry.image } : {}) }]
      : []);
}

export function missingLetters(word: string) {
  return /[aeiou]/i.test(word) ? word.replace(/[aeiou]/i, "_") : word.replace(/[a-z]/i, "_");
}

export function scramble(word: string) {
  const letters = Array.from(word);
  const reversed = letters.slice().reverse().join("");
  return reversed === word && letters.length > 1 ? [...letters.slice(1), letters[0]].join("") : reversed;
}

export function spellingOptions(word: string, index: number) {
  const letters = Array.from(word);
  const positions = letters.flatMap((letter, i) => /[a-z]/i.test(letter) ? [i] : []);
  const position = positions[Math.floor(positions.length / 2)];
  if (position === undefined) return [word];
  const mode = index % 4;
  if (mode === 0 && positions.length > 2) letters.splice(position, 1);
  else if (mode === 1 && letters[position + 1] && /[a-z]/i.test(letters[position + 1]!) &&
    letters[position] !== letters[position + 1]) {
    [letters[position], letters[position + 1]] = [letters[position + 1]!, letters[position]!];
  } else if (mode === 2) letters.splice(position, 0, letters[position]!);
  else letters[position] = letters[position]?.toLowerCase() === "e" ? "a" : "e";
  const wrong = letters.join("");
  return index % 2 ? [word, wrong] : [wrong, word];
}
