"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { getBook, units, type World } from "@/features/curriculum/catalog";
import type { AssetOrigin, AssetRights } from "@/features/curriculum/asset-rights";
import { getImageSource } from "@/features/curriculum/asset-rights";
import styles from "./admin.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const queueKey = "chispitas.admin.image-requests.v1";
const requestSubjects: Record<World, string> = { englishworld: "English", scienceworld: "Science", socialscienceworld: "Socialscience" };
const tableHeaders = ["Word", "Subject", "Spanish", "Section", "Subsection", "Action", "Image instructions", "Mapping reference"];
const mappingInstruction = "Map the selected entries after verifying their word, translation, subsection and current image against the workbook. Reuse each new image path for other workbook rows with the same word and meaning across sections and subjects. Preserve different meanings, including hot weather (caluroso) versus feeling hot (tener calor), even when they share an old image. Preserve original files.";
function tableCell(value: string) { return value.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/[\r\n]+/g, " "); }
function selectionId(unitId: string, index: number, word: { word: string; translation: string; subsection: string; image: string }) {
  return JSON.stringify([unitId, index, word.word, word.translation, word.subsection, word.image]);
}
const vocabularyEntries = units.flatMap((unit) => unit.vocabulary.map((word, index) => ({
  id: selectionId(unit.id, index, word), unitId: unit.id, section: unit.title,
  subject: getBook(unit.bookId).world, vocabularyIndex: index,
  word: word.word, translation: word.translation, subsection: word.subsection,
  currentImage: word.image,
})));
type ImageSelection = { id: string; note: string };
const originLabels: Record<AssetOrigin, string> = {
  "AI-generated": "AI-generated image",
  "AI-edited": "Editada con IA · origen documentado",
  "External source": "Fuente externa documentada",
  "Project drawing": "Dibujo del proyecto · uso de IA sin confirmar",
  "Generated, tool unrecorded": "Ilustración generada · herramienta sin registrar",
  "Owner-supplied": "Aportada por la propietaria · uso de IA sin confirmar",
  "Unknown": "Origen sin confirmar",
};
const subjects: { id: World; label: string }[] = [
  { id: "englishworld", label: "Inglés" }, { id: "scienceworld", label: "Ciencias" },
  { id: "socialscienceworld", label: "Ciencias Sociales" },
];

function Picture({ image, word }: { image: string; word: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <p role="status">No se pudo cargar la imagen.</p> :
    <a href={`${basePath}${image}`} target="_blank" rel="noreferrer" aria-label={`Ampliar imagen: ${word}`}>
      <Image src={`${basePath}${image}`} alt={`Ilustración asignada a ${word}`} width={220} height={180}
        unoptimized onError={() => setFailed(true)} />
    </a>;
}

export default function AdminReview({ rights, verifier }: { rights: Record<string, AssetRights>; verifier: string }) {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [subject, setSubject] = useState<World>("englishworld");
  const [section, setSection] = useState("");
  const [subsection, setSubsection] = useState("");
  const [selected, setSelected] = useState<ImageSelection[]>([]);
  const [queueMessage, setQueueMessage] = useState("");
  const [showQueue, setShowQueue] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const copyField = useRef<HTMLTextAreaElement>(null);
  const requests = selected.flatMap((selection) => {
    const entry = vocabularyEntries.find((item) => item.id === selection.id);
    return entry ? [{ ...entry, note: selection.note }] : [];
  });
  const requestRows = requests.map((entry) => [entry.word, requestSubjects[entry.subject], entry.translation, entry.section,
    entry.subsection || "—", entry.currentImage ? "Replace" : "Create", entry.note || "—", `${entry.unitId}:${entry.vocabularyIndex}`]);
  const requestText = [
    `Create a separate educational illustration for each distinct vocabulary meaning in the table below. Use the subject, section, Spanish meaning and image instructions as context. Keep a consistent child-friendly style, plain background and no text, labels or watermarks. Return each image with its mapping reference so it can be matched to the vocabulary list. ${mappingInstruction}`,
    "", `| ${tableHeaders.join(" | ")} |`, `| ${tableHeaders.map(() => "---").join(" | ")} |`,
    ...requestRows.map((row) => `| ${row.map(tableCell).join(" | ")} |`),
  ].join("\n");
  const available = units.filter((unit) => getBook(unit.bookId).world === subject);
  const unit = available.find((entry) => entry.id === section) ?? available[0];
  const words = unit?.vocabulary.map((entry, index) => ({ ...entry, index }))
    .filter((entry) => !subsection || entry.subsection === subsection) ?? [];

  async function unlock(event: React.FormEvent) {
    event.preventDefault();
    try {
      const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pin));
      const hex = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
      if (verifier && hex === verifier) {
        setUnlocked(true); setPin(""); setError("");
        try {
          const saved: unknown = JSON.parse(localStorage.getItem(queueKey) ?? "[]");
          if (Array.isArray(saved)) setSelected(saved.filter((item): item is ImageSelection =>
            !!item && typeof item === "object" && typeof item.id === "string" && typeof item.note === "string" &&
            vocabularyEntries.some((entry) => entry.id === item.id))
            .filter((item, index, list) => list.findIndex((other) => other.id === item.id) === index));
        } catch { setQueueMessage("No se pudo recuperar la selección guardada. Puedes elegir las palabras de nuevo."); }
      }
      else { setError("Contraseña incorrecta. Inténtalo de nuevo."); setPin(""); }
    } catch { setError("No se pudo comprobar la contraseña en este navegador."); }
  }

  function saveSelection(next: ImageSelection[]) {
    setSelected(next);
    if (next.length) setShowQueue(true);
    setCopyMessage("");
    setQueueMessage("");
    try { localStorage.setItem(queueKey, JSON.stringify(next)); }
    catch { setQueueMessage("La selección funciona en esta página, pero no se pudo guardar en este navegador. Descarga la solicitud antes de cerrar."); }
  }

  async function copyRequests() {
    try {
      await navigator.clipboard.writeText(requestText);
      setCopyMessage("Tabla e instrucciones copiadas. Pégalas en ChatGPT.");
      setManualCopy(false);
    } catch {
      setManualCopy(true);
      setCopyMessage("No se pudo copiar automáticamente. Selecciona y copia el texto de abajo.");
    }
  }

  function downloadRequests() {
    const payload = {
      version: 1, workbook: "curriculum/SectionList.xlsx", tool: "ChatGPT",
      instruction: `Generate one educational illustration per selected vocabulary meaning. Use the notes and section context. No text, labels or watermarks. ${mappingInstruction} Save new lossless WebP files and record AI-generated image / ChatGPT. Do not push or publish.`,
      entries: requests,
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url; link.download = "vocabulary-image-requests.json";
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setShowQueue(true);
  }

  if (!unlocked) return <section className={styles.page}>
    <form className={styles.gate} onSubmit={unlock}>
      <span className={styles.eyebrow}>ADMINISTRACIÓN</span>
      <h1>Revisión de vocabulario</h1>
      <p>Introduce la contraseña de 4 dígitos para revisar las imágenes y sus créditos.</p>
      <label>Contraseña<input type="password" inputMode="numeric" pattern="[0-9]{4}" maxLength={4}
        autoComplete="off" required value={pin} onChange={(event) => setPin(event.target.value)} /></label>
      <button disabled={!verifier}>Entrar</button>
      {!verifier && <p role="status">Acceso sin configurar. Consulta la configuración local de administración.</p>}
      {error && <p role="alert">{error}</p>}
    </form>
  </section>;

  return <section className={styles.page}>
    <header className={styles.heading}><div><span className={styles.eyebrow}>ADMINISTRACIÓN</span>
      <h1>Revisión de vocabulario</h1><p>Comprueba cada palabra, su imagen y la información de derechos disponible.</p></div>
      <button onClick={() => { setUnlocked(false); setPin(""); setSelected([]); setShowQueue(false); setQueueMessage(""); setCopyMessage(""); setManualCopy(false); }}>Bloquear</button></header>
    <div className={styles.filters}>
      <label>Asignatura<select value={subject} onChange={(e) => { setSubject(e.target.value as World); setSection(""); setSubsection(""); }}>
        {subjects.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
      </select></label>
      <label>Sección<select value={unit?.id ?? ""} onChange={(e) => { setSection(e.target.value); setSubsection(""); }}>
        {available.map((entry) => <option key={entry.id} value={entry.id}>{entry.spanishTitle || entry.title}</option>)}
      </select></label>
      <label>Subsección<select value={subsection} onChange={(e) => setSubsection(e.target.value)}>
        <option value="">Toda la sección</option>
        {unit?.subsections.map((entry) => <option key={entry.id} value={entry.title}>{entry.spanishTitle || entry.title}</option>)}
      </select></label>
    </div>
    <section className={styles.queue} aria-label="Imágenes seleccionadas">
      <div><h2>Imágenes por crear</h2><p>{requests.length} {requests.length === 1 ? "palabra seleccionada" : "palabras seleccionadas"} · puedes combinar asignaturas y secciones.</p></div>
      <div className={styles.actions}>
        <button disabled={!requests.length} onClick={downloadRequests}>Create Image</button>
        <button disabled={!requests.length} onClick={copyRequests}>Copiar tabla para ChatGPT</button>
        <button disabled={!requests.length} onClick={() => setShowQueue(!showQueue)} aria-expanded={showQueue}>Revisar selección</button>
        <button disabled={!requests.length} onClick={() => { saveSelection([]); setShowQueue(false); }}>Vaciar selección</button>
      </div>
      <p>Marca las imágenes incorrectas con Replace o selecciona palabras sin imagen. Create Image descarga la solicitud: adjúntala en este chat para generar las imágenes y asignarlas al Excel. La selección se guarda en este navegador.</p>
      {queueMessage && <p role="status">{queueMessage}</p>}
      {copyMessage && <p role="status">{copyMessage}</p>}
      {manualCopy && requests.length > 0 && <label>Texto para ChatGPT
        <textarea className={styles.copyText} ref={copyField} readOnly value={requestText} onFocus={(event) => event.target.select()} />
        <button onClick={() => { copyField.current?.focus(); copyField.current?.select(); }}>Seleccionar texto</button>
      </label>}
      {showQueue && <div>
        <p role="status">Copia la tabla en ChatGPT o adjunta vocabulary-image-requests.json en este chat. Las imágenes todavía no se han generado ni asignado.</p>
        <div className={styles.tableScroll} role="region" aria-label="Tabla de imágenes por crear" tabIndex={0}>
          <table className={styles.requestTable}><caption>Palabras seleccionadas para crear imágenes</caption>
            <thead><tr>{["Palabra", "Asignatura", "Español", "Sección", "Subsección", "Acción", "Instrucciones", "Referencia", ""].map((heading, index) => <th scope="col" key={index}>{heading || "Quitar"}</th>)}</tr></thead>
            <tbody>{requests.map((entry, index) => <tr key={entry.id}>
              {requestRows[index]?.map((value, column) => <td key={column}>{value}</td>)}
              <td><button aria-label={`Quitar ${entry.word} de ${entry.section}`} onClick={() => saveSelection(selected.filter((item) => item.id !== entry.id))}>Quitar</button></td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>}
    </section>
    <p className={styles.notice}>Los derechos mostrados proceden del registro del proyecto. Una licencia registrada no equivale a una autorización legal verificada. Revisa la fuente, la autoría y las condiciones antes de publicar.</p>
    <p role="status">{words.length} palabras · {words.filter((word) => word.image).length} con imagen</p>
    <div className={styles.list}>
      {words.map((word) => {
        const id = selectionId(unit!.id, word.index, word);
        const selection = selected.find((entry) => entry.id === id);
        const record = word.image ? rights[word.image] : undefined;
        const source = getImageSource(record);
        return <article className={styles.card} key={`${unit?.id}-${word.index}`}>
          <div className={styles.word}><h2 lang="en">{word.word}</h2><p>{word.translation}</p><small>{word.subsection || "Sin subsección"}</small>
            <button className={styles.replace} aria-pressed={!!selection} onClick={() => saveSelection(selection
              ? selected.filter((entry) => entry.id !== id) : [...selected, { id, note: "" }])}>
              {selection ? "Seleccionada · quitar" : word.image ? "Replace" : "Seleccionar para crear"}
            </button>
            {selection && <label className={styles.note}>¿Qué debe mostrar la imagen?
              <textarea value={selection.note} maxLength={1000} placeholder="Opcional: explica qué está mal o cómo debe ser."
                onChange={(event) => saveSelection(selected.map((entry) => entry.id === id ? { ...entry, note: event.target.value } : entry))} />
            </label>}
          </div>
          <div className={styles.picture}>{word.image ? <Picture key={word.image} image={word.image} word={word.word} /> : <p>Sin imagen</p>}</div>
          <div className={styles.rights}><h3>Derechos y procedencia</h3>
            {word.image && <p aria-label={`Procedencia de ${word.word}`}>{originLabels[record?.origin ?? "Unknown"]}</p>}
            {word.image && record?.aiTool && <p>AI tool: {source.aiTool}</p>}
            <strong>{!word.image ? "Sin imagen para revisar" : record?.origin === "AI-generated" ? "Uso sujeto a los términos de la herramienta de IA" : record?.hasLicence ? "Licencia registrada · comprobar condiciones" : "Pendiente de revisión de derechos"}</strong>
            {record ? <>{record.origin !== "AI-generated" && record.records.map((text, index) => <p key={index}>{text.replace(/\[([^\]]+)\]\((?:<https?:\/\/[^>]+>|https?:\/\/[^\s]+?)\)(?=\s|[.,;|]|$)/g, "$1")}</p>)}
              <ul>{record.links.map((link, index) => <li key={index}><a href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a></li>)}</ul>
            </> : word.image ? <p>No hay información específica de licencia para este archivo.</p> : null}
            {word.image && <small className={styles.path}>{word.image}</small>}
          </div>
        </article>;
      })}
    </div>
    {!words.length && <p>No hay vocabulario en esta selección.</p>}
  </section>;
}
