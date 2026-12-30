import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const basePath = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";

test("replacement requests persist and export only selected vocabulary associations", async ({ page }, testInfo) => {
  test.skip(!process.env.ADMIN_REVIEW_TEST_PIN, "Requires local-only review configuration");
  await page.goto(`${basePath}/admin/`);
  const unlock = async () => {
    await page.getByLabel("Contraseña").fill(process.env.ADMIN_REVIEW_TEST_PIN!);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
  };
  await unlock();
  await expect(page.getByRole("button", { name: "Create Image", exact: true })).toBeDisabled();
  const snake = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^snake$/i }) });
  await snake.getByRole("button", { name: "Replace", exact: true }).click();
  await snake.getByLabel("¿Qué debe mostrar la imagen?").fill("Una serpiente entera, sin patas.");
  await expect(page.getByRole("table")).toContainText("English");
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s03");
  await expect(snake.getByRole("button", { name: "Replace", exact: true })).toBeVisible();
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s00");
  await expect(snake.getByRole("button", { name: "Seleccionada · quitar", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await unlock();
  await expect(snake.getByLabel("¿Qué debe mostrar la imagen?")).toHaveValue("Una serpiente entera, sin patas.");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Create Image", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("vocabulary-image-requests.json");
  const payload = JSON.parse(await readFile((await download.path())!, "utf8"));
  expect(payload.entries).toHaveLength(1);
  expect(payload.instruction).toContain("same word and meaning across sections and subjects");
  expect(payload.instruction).toContain("Preserve different meanings");
  expect(payload.entries[0]).toMatchObject({ unitId: "english-2-b1-s00", subsection: "Animals", word: "snake", translation: "serpiente", note: "Una serpiente entera, sin patas." });
  await expect(page.getByText("Las imágenes todavía no se han generado ni asignado.", { exact: false })).toBeVisible();
  await page.getByRole("region", { name: "Imágenes seleccionadas" }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("replacement-queue.png") });
  await page.getByRole("button", { name: /^Quitar snake de/ }).click();
  await expect(page.getByRole("button", { name: "Create Image", exact: true })).toBeDisabled();
  await page.getByLabel("Asignatura").selectOption("scienceworld");
  const missing = page.getByRole("article").filter({ has: page.getByRole("button", { name: "Seleccionar para crear", exact: true }) }).first();
  await missing.getByRole("button", { name: "Seleccionar para crear", exact: true }).click();
  await expect(page.getByRole("button", { name: "Create Image", exact: true })).toBeEnabled();
  await page.getByRole("button", { name: "Vaciar selección", exact: true }).click();
  await expect(page.getByRole("button", { name: "Create Image", exact: true })).toBeDisabled();
});

test("ChatGPT table combines subjects, copies notes and supports manual copying", async ({ page }, testInfo) => {
  test.skip(!process.env.ADMIN_REVIEW_TEST_PIN, "Requires local-only review configuration");
  await page.goto(`${basePath}/admin/`);
  await page.getByLabel("Contraseña").fill(process.env.ADMIN_REVIEW_TEST_PIN!);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copiar tabla para ChatGPT", exact: true })).toBeDisabled();
  const first = page.getByRole("article").first();
  await first.getByRole("button").click();
  await first.getByLabel("¿Qué debe mostrar la imagen?").fill("Entero | sin texto\nfondo blanco");
  for (const subject of ["scienceworld", "socialscienceworld"]) {
    await page.getByLabel("Asignatura").selectOption(subject);
    await first.getByRole("button").click();
  }
  const table = page.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(4);
  for (const label of ["English", "Science", "Socialscience"]) await expect(table.getByRole("cell", { name: label, exact: true })).toBeVisible();
  await page.getByRole("region", { name: "Imágenes seleccionadas", exact: true }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("chatgpt-table.png") });
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
    writeText: async (text: string) => { sessionStorage.setItem("test-copied-table", text); },
  } }));
  await page.getByRole("button", { name: "Copiar tabla para ChatGPT", exact: true }).click();
  const copied = await page.evaluate(() => sessionStorage.getItem("test-copied-table"));
  expect(copied).toContain("| Word | Subject | Spanish |");
  expect(copied).toContain("same word and meaning across sections and subjects");
  expect(copied).toContain("Preserve different meanings");
  expect(copied).toContain("Entero \\| sin texto fondo blanco");
  for (const label of ["English", "Science", "Socialscience"]) expect(copied).toContain(`| ${label} |`);
  await expect(page.getByText("Tabla e instrucciones copiadas. Pégalas en ChatGPT.")).toBeVisible();
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
    writeText: async () => { throw new Error("Clipboard denied"); },
  } }));
  await page.getByRole("button", { name: "Copiar tabla para ChatGPT", exact: true }).click();
  await expect(page.getByLabel("Texto para ChatGPT")).toHaveValue(copied!);
  await page.getByRole("button", { name: "Seleccionar texto", exact: true }).click();
  expect(await page.getByLabel("Texto para ChatGPT").evaluate((element: HTMLTextAreaElement) => element.selectionEnd - element.selectionStart)).toBe(copied!.length);
});

test("admin review stays locked and validates a four-digit input", async ({ page }) => {
  await page.goto(`${basePath}/admin/`);
  await expect(page.getByRole("heading", { name: "Revisión de vocabulario" })).toBeVisible();
  await expect(page.getByLabel("Contraseña")).toHaveAttribute("pattern", "[0-9]{4}");
  await expect(page.getByLabel("Asignatura")).toHaveCount(0);
});

test("local configured review filters vocabulary and relocks on refresh", async ({ page }) => {
  test.skip(!process.env.ADMIN_REVIEW_TEST_PIN, "Requires local-only review configuration");
  await page.goto(`${basePath}/admin/`);
  await page.getByLabel("Contraseña").fill(process.env.ADMIN_REVIEW_TEST_PIN!);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.getByLabel("Asignatura").selectOption("socialscienceworld");
  await expect(page.getByLabel("Subsección")).toHaveValue("");
  await expect(page.getByRole("article").first()).toBeVisible();
  await expect(page.getByText("Derechos y procedencia", { exact: true }).first()).toBeVisible();
  await page.getByLabel("Asignatura").selectOption("englishworld");
  const sub = page.getByLabel("Subsección");
  const options = await sub.locator("option").allTextContents();
  expect(options.length).toBeGreaterThan(1);
  await sub.selectOption({ index: 1 });
  await expect(sub).not.toHaveValue("");
  await page.getByLabel("Asignatura").selectOption("scienceworld");
  await expect(sub).toHaveValue("");
  await page.reload();
  await expect(page.getByLabel("Contraseña")).toBeVisible();
  await expect(page.getByLabel("Asignatura")).toHaveCount(0);
});

for (const width of [390, 768, 1280]) {
  test(`configured review fits ${width}px and loads its images`, async ({ page }, testInfo) => {
    test.skip(!process.env.ADMIN_REVIEW_TEST_PIN, "Requires local-only review configuration");
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${basePath}/admin/`);
    await page.getByLabel("Contraseña").fill(process.env.ADMIN_REVIEW_TEST_PIN!);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await page.getByLabel("Asignatura").selectOption("socialscienceworld");
    await expect(page.getByRole("article").first()).toBeVisible();
    await expect(page.getByRole("article").first().getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.getByRole("article").first().getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await page.screenshot({ path: testInfo.outputPath(`admin-${width}.png`), fullPage: false });
    await page.getByRole("article").first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath(`admin-source-${width}.png`), fullPage: false });
    await page.getByLabel("Asignatura").selectOption("englishworld");
    const sheetImage = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^red$/i }) });
    await expect(sheetImage.getByLabel("Procedencia de red", { exact: true })).toHaveText("AI-generated image");
    await expect(sheetImage).toContainText("AI tool: ChatGPT");
    await expect(sheetImage.getByText("Uso sujeto a los términos de la herramienta de IA", { exact: true })).toBeVisible();
    await expect(sheetImage.getByText("Pendiente de revisión de derechos", { exact: true })).toHaveCount(0);
    await expect(sheetImage).not.toContainText("Owner-supplied sheet");
    await sheetImage.getByRole("button", { name: "Replace", exact: true }).click();
    await sheetImage.getByLabel("¿Qué debe mostrar la imagen?").fill("Una muestra del color rojo, sin texto.");
    await sheetImage.scrollIntoViewIfNeeded();
    await expect(sheetImage.getByRole("img")).toHaveJSProperty("complete", true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`admin-sheet-${width}.png`), fullPage: false });
    await page.getByRole("region", { name: "Imágenes seleccionadas", exact: true }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("table")).toContainText("English");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`admin-table-${width}.png`) });
    await page.getByRole("button", { name: "Bloquear", exact: true }).click();
    await expect(page.getByLabel("Contraseña")).toBeVisible();
  });
}

test("documented AI and external origins retain independent rights statuses and evidence", async ({ page }, testInfo) => {
  test.skip(!process.env.ADMIN_REVIEW_TEST_PIN, "Requires local-only review configuration");
  await page.goto(`${basePath}/admin/`);
  await page.getByLabel("Contraseña").fill(process.env.ADMIN_REVIEW_TEST_PIN!);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s03");
  const eyes = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^eye$/i }) });
  await expect(eyes.getByLabel("Procedencia de eye", { exact: true })).toHaveText("AI-generated image");
  await expect(eyes.getByText("Uso sujeto a los términos de la herramienta de IA", { exact: true })).toBeVisible();
  await expect(page.locator('a[href*="github.com/AE22589/educational-gaming-platform"]')).toHaveCount(0);
  await eyes.scrollIntoViewIfNeeded();
  await expect(eyes.getByRole("img")).toHaveJSProperty("complete", true);
  expect(await eyes.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({ path: testInfo.outputPath("admin-ai-origin.png"), fullPage: false });
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s00");
  const red = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^red$/i }) });
  await expect(red.getByLabel("Procedencia de red", { exact: true })).toHaveText("AI-generated image");
  await expect(red).toContainText("AI tool: ChatGPT");
  await expect(red).not.toContainText("Owner-supplied sheet");
  await expect(red.getByText("Uso sujeto a los términos de la herramienta de IA", { exact: true })).toBeVisible();
  await page.getByRole("combobox", { name: "Subsección", exact: true }).selectOption("Numbers");
  await expect(page.getByRole("article")).toHaveCount(28);
  for (const word of ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "one hundred"]) {
    const card = page.getByRole("article").filter({ has: page.getByRole("heading", { name: word, exact: true }) });
    await expect(card.getByLabel(`Procedencia de ${word}`, { exact: true })).toHaveText("AI-generated image");
    await expect(card).toContainText("AI tool: ChatGPT");
    await expect(card.getByRole("img")).toHaveJSProperty("src", new URL(`${basePath}/images/vocabulary/english/english-2-b1-s00/numbers/${word.replaceAll(" ", "-")}-review.webp`, page.url()).href);
    await card.scrollIntoViewIfNeeded();
    await expect(card.getByRole("img")).toHaveJSProperty("complete", true);
    expect(await card.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s01");
  const badminton = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^badminton$/i }) });
  await expect(badminton.getByLabel("Procedencia de badminton", { exact: true })).toHaveText("AI-generated image");
  await expect(badminton).toContainText("AI tool: ChatGPT");
  await expect(badminton.getByText("Uso sujeto a los términos de la herramienta de IA", { exact: true })).toBeVisible();
  await expect(page.getByText("Aportada por la propietaria · uso de IA sin confirmar", { exact: true })).toHaveCount(0);
  await badminton.scrollIntoViewIfNeeded();
  await expect(badminton.getByRole("img")).toHaveJSProperty("complete", true);
  await page.screenshot({ path: testInfo.outputPath("admin-owner-confirmed.png"), fullPage: false });
  await page.getByLabel("Asignatura").selectOption("socialscienceworld");
  const archipelago = page.getByRole("article").filter({ has: page.getByRole("heading", { name: /^archipelago$/i }) });
  await expect(archipelago.getByLabel("Procedencia de archipelago", { exact: true })).toHaveText("Fuente externa documentada");
  await expect(archipelago.getByText("Licencia registrada · comprobar condiciones", { exact: true })).toBeVisible();
});
