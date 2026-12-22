import type { ReactNode } from "react";
import { getBook, units } from "@/features/curriculum/catalog";
import { ExamPracticeProvider } from "./selection";

export const metadata = { title: "Crea tus juegos · Chispitas" };

export default function ExamPreparationLayout({ children }: { children: ReactNode }) {
  const entries = units.flatMap((unit) => {
    const { world } = getBook(unit.bookId);
    return unit.vocabulary.map(({ word, translation, image, audioPath, subsection }, index) => ({
      id: `${unit.id}-${index}`, world, topic: unit.spanishTitle || unit.title,
      unitId: unit.id, subsection,
      word, translation, picture: image || undefined, audioPath,
      group: "", phrase: word,
    }));
  });
  return <ExamPracticeProvider entries={entries}>{children}</ExamPracticeProvider>;
}
