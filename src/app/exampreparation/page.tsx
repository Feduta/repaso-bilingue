"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { getBook, units } from "@/features/curriculum/catalog";
import { useExamPractice, type ExamWord } from "./selection";
import styles from "./exam.module.css";

const subjects = [
  { id: "englishworld", label: "Inglés", icon: "🔤" },
  { id: "scienceworld", label: "Ciencias", icon: "🔬" },
  { id: "socialscienceworld", label: "Ciencias Sociales", icon: "🌎" },
] as const;

function searchKey(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function WordLabel({ entry }: { entry: ExamWord }) {
  return <span><strong lang="en">{entry.word}</strong><span> · {entry.translation}</span><small>{entry.topic}</small></span>;
}

export default function ExamPreparationPage() {
  const { entries, subject, setSubject, selected, setSelected } = useExamPractice();
  const [query, setQuery] = useState("");
  const [unitId, setUnitId] = useState("");
  const [subsection, setSubsection] = useState("");
  const availableUnits = units.filter((unit) => getBook(unit.bookId).world === subject);
  const unit = availableUnits.find((entry) => entry.id === unitId);
  const search = searchKey(query);
  const results = !subject ? [] : entries.filter((entry) => entry.world === subject &&
    (!unitId || entry.unitId === unitId) && (!subsection || entry.subsection === subsection) &&
    [entry.word, entry.translation].some((value) => searchKey(value).includes(search)));
  const selectedIds = new Set(selected.map(({ id }) => id));

  return (
    <section className={`coming-soon ${styles.page}`} aria-labelledby="exam-title">
      <h1 id="exam-title">Crea tus juegos</h1>
      <p className={styles.intro}>Elige palabras del vocabulario y crea tus propios juegos.</p>
      <div className={`coming-soon-card ${styles.panel}`}>
        <h2 id="exam-subjects">Elige una asignatura</h2>
        <div className={styles.subjects} role="group" aria-labelledby="exam-subjects">
          {subjects.map(({ id, label, icon }) => (
            <button type="button" key={id} data-subject={id} aria-pressed={subject === id}
              onClick={() => { setSubject(id); setQuery(""); setUnitId(""); setSubsection(""); }}>
              <span aria-hidden="true">{icon}</span> {label}
            </button>
          ))}
        </div>
        {subject && <div className={styles.filters}>
          <label>Sección<select aria-label="Sección" value={unitId} onChange={(event) => {
            setUnitId(event.target.value); setSubsection("");
          }}>
            <option value="">Todas las secciones</option>
            {availableUnits.map((entry) => <option key={entry.id} value={entry.id}>{entry.spanishTitle || entry.title}</option>)}
          </select></label>
          <label>Subsección<select aria-label="Subsección" value={subsection} disabled={!unit?.subsections.length}
            onChange={(event) => setSubsection(event.target.value)}>
            <option value="">Toda la sección</option>
            {unit?.subsections.map((entry) => <option key={entry.id} value={entry.title}>{entry.spanishTitle || entry.title}</option>)}
          </select></label>
        </div>}
      </div>
      <div className={styles.columns}>
        {subject && (
          <div className={`coming-soon-card ${styles.panel}`}>
            <h2>Vocabulario disponible</h2>
            <label htmlFor="exam-search">Escribe en inglés o en español</label>
            <input id="exam-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            {results.length === 0 && <p role="status">No hay palabras que coincidan.</p>}
            {results.length > 0 && (
              <ul className={`${styles.words} ${styles.available}`} aria-label="Resultados">
                {results.map((entry) => (
                  <li key={entry.id}>
                    {entry.picture && <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${entry.picture}`}
                      alt="" width={44} height={44} unoptimized className={styles.thumbnail} />}
                    <WordLabel entry={entry} />
                    <button type="button" disabled={selectedIds.has(entry.id)} aria-label={`Añadir ${entry.word}`}
                      onClick={() => setSelected((previous) => [...previous, entry])}>
                      {selectedIds.has(entry.id) ? "Añadida" : "Añadir"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className={`coming-soon-card ${styles.panel}`}>
          <h2>Mi lista</h2>
          <p role="status">{selected.length === 1 ? "1 palabra seleccionada" : `${selected.length} palabras seleccionadas`}</p>
          {selected.length === 0 ? <p>Añade las palabras que quieres practicar.</p> : (
            <ul className={styles.words} aria-label="Palabras seleccionadas">
              {selected.map((entry) => (
                <li key={entry.id}>
                  <WordLabel entry={entry} />
                  <button type="button" aria-label={`Quitar ${entry.word}`}
                    onClick={() => setSelected((previous) => previous.filter(({ id }) => id !== entry.id))}>Quitar</button>
                </li>
              ))}
            </ul>
          )}
          {selected.length ? <Link className={`action ${styles.create}`} href="/exampreparation/games">Crear mis juegos</Link>
            : <button className={`action ${styles.create}`} disabled>Crear mis juegos</button>}
        </div>
      </div>
      <Link className="action" href="/">Volver al inicio</Link>
    </section>
  );
}
