"use client";

import Image from "next/image";
import { useState } from "react";
import type { World } from "@/features/curriculum/catalog";
import {
  activities, subjects, worksheetUnits, unitWords, searchKey, missingLetters, scramble,
  spellingOptions, type Activity, type WorksheetWord,
} from "@/features/worksheets/worksheet";
import styles from "./worksheet.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function ActivityExample({ activity }: { activity: Activity }) {
  const examples = {
    pictures: ["🌳 ───── tree", "🐟 ───── fish"],
    letters: ["p l _ n t", "r _ v e r"],
    names: ["🌳  __________", "🐟  __________"],
    translation: ["tree ───── árbol", "fish ───── pez"],
    geography: ["v r i e r  →  river", "h l i l  →  hill"],
    spelling: ["○ forrest   ✓ forest", "✓ river     ○ rvier"],
  };
  return <span className={styles.example} aria-hidden="true">
    {examples[activity].map((line) => <span key={line}>{line}</span>)}
  </span>;
}

function Picture({ word }: { word: WorksheetWord }) {
  return word.image ? <Image src={`${basePath}${word.image}`} alt="Imagen de vocabulario"
    width={56} height={56} unoptimized className={styles.picture} /> : null;
}

function Printable({ words, chosen, title }: {
  words: WorksheetWord[]; chosen: Activity[]; title: string;
}) {
  return (
    <article className={styles.paper} aria-label="Ficha imprimible">
      <h2>{title || "Mi ficha de vocabulario"}</h2>
      <p>Nombre: __________________________ &nbsp; Fecha: ______________</p>
      {chosen.map((id, index) => {
        const activity = activities.find((a) => a.id === id)!;
        const items = id === "pictures" || id === "names" ? words.filter((w) => w.image)
          : words;
        return (
          <section key={id} className={styles.printSection}>
            <h3>{index + 1}. {activity.label}</h3>
            <p>{activity.description}</p>
            {id === "pictures" || id === "translation" ? (
              <div className={styles.match}>
                <ol>{items.map((w) => <li key={w.id}>{id === "pictures" ? <Picture word={w} /> : w.word}</li>)}</ol>
                <ol type="A">{items.slice().reverse().map((w) => <li key={w.id}>{id === "pictures" ? w.word : w.translation}</li>)}</ol>
              </div>
            ) : (
              <ol>{items.map((w, i) => <li key={w.id}>
                {id === "letters" && <span>{missingLetters(w.word)} __________________</span>}
                {id === "names" && <><Picture word={w} /> <span className={styles.line} /></>}
                {id === "geography" && <span>{scramble(w.word)} → __________________</span>}
                {id === "spelling" && <span>{spellingOptions(w.word, i).join("     /     ")}</span>}
              </li>)}</ol>
            )}
          </section>
        );
      })}
    </article>
  );
}

export default function WorksheetCreator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [subject, setSubject] = useState<World>("englishworld");
  const [unitId, setUnitId] = useState("");
  const [subsection, setSubsection] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<WorksheetWord[]>([]);
  const [english, setEnglish] = useState("");
  const [spanish, setSpanish] = useState("");
  const [chosen, setChosen] = useState<Activity[]>([]);
  const [title, setTitle] = useState("Mi ficha de vocabulario");
  const [notice, setNotice] = useState("");

  const units = worksheetUnits.filter((u) => u.world === subject);
  const unit = units.find((u) => u.id === unitId) || units[0];
  const words = unit ? unitWords(unit, subsection) : [];
  const search = searchKey(query);
  const results = words.filter((w) => [w.word, w.translation].some((v) => searchKey(v).includes(search)));
  const selectedIds = new Set(selected.map((w) => w.id));
  const pictureCount = selected.filter((w) => w.image).length;
  const canCreate = chosen.length >= 2 && chosen.length <= 3 &&
    (!chosen.some((a) => a === "pictures" || a === "names") || pictureCount > 0);

  function changeSubject(value: World) {
    setSubject(value); setUnitId(""); setSubsection(""); setQuery("");
  }
  function toggleActivity(id: Activity) {
    setNotice("");
    if (chosen.includes(id)) setChosen(chosen.filter((a) => a !== id));
    else if (chosen.length < 3) setChosen([...chosen, id]);
    else setNotice("Quita una actividad para elegir otra.");
  }
  function addCustom(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const word = english.trim(), translation = spanish.trim();
    if (!word || !translation) return;
    if (selected.some((w) => searchKey(w.word) === searchKey(word) && searchKey(w.translation) === searchKey(translation))) {
      setNotice("Esta palabra ya está en tu lista."); return;
    }
    setSelected([...selected, { id: `custom-${crypto.randomUUID()}`, word, translation }]);
    setEnglish(""); setSpanish(""); setNotice("Palabra añadida.");
  }
  function goTo(next: 1 | 2 | 3) {
    setStep(next); setNotice(""); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className={styles.page} aria-labelledby="worksheet-title">
      <div className={styles.editor}>
        <h1 id="worksheet-title">Creador de fichas</h1>
        <p>Selecciona palabras, elige actividades y prepara una ficha para imprimir.</p>
        <nav aria-label="Pasos de la ficha"><ol className={styles.steps}>
          {["Vocabulario", "Actividades", "Ficha"].map((label, i) =>
            <li key={label}><button type="button" aria-current={step === i + 1 ? "step" : undefined}
              disabled={i === 1 ? !selected.length : i === 2 ? !selected.length || !canCreate : false}
              onClick={() => goTo((i + 1) as 1 | 2 | 3)}>{i + 1}. {label}</button></li>)}
        </ol></nav>
        {step === 1 && <>
          <div className={styles.card}>
            <h2>Elige una asignatura</h2>
            <div className={styles.subjects} role="group" aria-label="Asignaturas">
              {subjects.map((s) => <button key={s.id} type="button" data-subject={s.id}
                aria-pressed={subject === s.id} onClick={() => changeSubject(s.id)}>{s.icon} {s.label}</button>)}
            </div>
            <div className={styles.fields}>
              <label>Sección<select aria-label="Sección" value={unit?.id || ""} onChange={(e) => {
                setUnitId(e.target.value); setSubsection(""); setQuery("");
              }}>{units.map((u) => <option key={u.id} value={u.id}>{u.spanishTitle || u.title}</option>)}</select></label>
              <label>Subsección<select aria-label="Subsección" value={subsection} onChange={(e) => setSubsection(e.target.value)}>
                <option value="">Toda la sección</option>
                {unit?.subsections.map((s) => <option key={s.id} value={s.title}>{s.spanishTitle || s.title}</option>)}
              </select></label>
            </div>
          </div>
          <div className={styles.columns}>
            <div className={styles.card}>
              <h2>Vocabulario disponible</h2>
              <label>Buscar en inglés o español<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
              <ul className={styles.wordList} aria-label="Vocabulario disponible">
                {results.map((w) => <li key={w.id}><Picture word={w} />
                  <span><strong lang="en">{w.word}</strong><small>{w.translation}</small></span>
                  <button type="button" disabled={selectedIds.has(w.id)} onClick={() => setSelected([...selected, w])}
                    aria-label={`Añadir ${w.word}`}>{selectedIds.has(w.id) ? "Añadida" : "Añadir"}</button>
                </li>)}
              </ul>
              {!results.length && <p>No hay palabras que coincidan.</p>}
            </div>
            <div className={styles.card}>
              <h2>Mi lista</h2>
              <p role="status">{selected.length} palabras seleccionadas</p>
              {!selected.length && <p>Añade palabras del vocabulario o escribe una nueva.</p>}
              <ul className={styles.wordList} aria-label="Palabras seleccionadas">
                {selected.map((w) => <li key={w.id}><span><strong lang="en">{w.word}</strong><small>{w.translation}</small></span>
                  <button type="button" aria-label={`Quitar ${w.word}`} onClick={() => {
                    setSelected(selected.filter((x) => x.id !== w.id));
                  }}>Quitar</button></li>)}
              </ul>
            </div>
          </div>
          <form className={styles.card} onSubmit={addCustom}>
            <h2>Añadir una palabra nueva</h2>
            <p>Las palabras nuevas se añaden solo a esta ficha.</p>
            <div className={styles.fields}>
              <label>Inglés<input required maxLength={80} value={english} onChange={(e) => setEnglish(e.target.value)} /></label>
              <label>Español<input required maxLength={120} value={spanish} onChange={(e) => setSpanish(e.target.value)} /></label>
            </div>
            <button type="submit">Añadir palabra</button>
          </form>
          <button className={styles.primary} disabled={!selected.length} onClick={() => goTo(2)}>Elegir actividades</button>
        </>}
        {step === 2 && <div className={styles.card}>
          <h2>Elige 2 o 3 actividades</h2>
          <p>Tu lista contiene {selected.length} palabras.</p>
          <div className={styles.activities}>
            {activities.map((a) => <button key={a.id} type="button" aria-pressed={chosen.includes(a.id)}
              onClick={() => toggleActivity(a.id)}><ActivityExample activity={a.id} />
              <strong>{a.label}</strong><small>{a.description}</small>
              <span className={styles.selection}>{chosen.includes(a.id) ? "✓ Seleccionada" : "+ Seleccionar"}</span></button>)}
          </div>
          {(chosen.includes("pictures") || chosen.includes("names")) && <p>Hay {pictureCount} palabras con imagen. Las actividades de imágenes usarán esas palabras.</p>}
          <label>Título de la ficha<input value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} /></label>
          <div className={styles.actions}>
            <button onClick={() => goTo(1)}>Editar vocabulario</button>
            <button className={styles.primary} disabled={!canCreate} onClick={() => goTo(3)}>Crear ficha</button>
          </div>
          {!canCreate && <p>Selecciona 2 o 3 actividades y las palabras necesarias para cada una.</p>}
        </div>}
        {notice && <p role="status">{notice}</p>}
      </div>
      {step === 3 && <>
        <div className={styles.editor}>
          <h2>Vista previa de impresión</h2>
          <div className={styles.actions}>
            <button onClick={() => goTo(2)}>Editar actividades</button>
            <button className={styles.primary} onClick={() => window.print()}>Imprimir / Guardar PDF</button>
          </div>
        </div>
        <Printable words={selected} chosen={chosen} title={title} />
      </>}
    </section>
  );
}
