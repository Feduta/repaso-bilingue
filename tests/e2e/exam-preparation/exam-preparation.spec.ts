import { expect, test } from "@playwright/test";

test("parents browse vocabulary by section and subsection before searching", async ({ page }) => {
  await page.goto("./exampreparation/");
  await page.getByRole("button", { name: "Inglés", exact: true }).click();
  const results = page.getByRole("list", { name: "Resultados" });
  await expect(results.getByRole("button", { name: "Añadir cat", exact: true }).first()).toBeVisible();
  await page.getByLabel("Sección", { exact: true }).selectOption("english-2-b1-s00");
  await page.getByLabel("Subsección", { exact: true }).selectOption("Animals");
  await expect(results.getByRole("button", { name: "Añadir red", exact: true })).toHaveCount(0);
  await results.getByRole("button", { name: "Añadir cat", exact: true }).click();
  await page.getByLabel("Subsección", { exact: true }).selectOption("Colors");
  await expect(results.getByRole("button", { name: "Añadir red", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Quitar cat" })).toBeVisible();
});

test("exam games use the selected vocabulary across subject searches", async ({ page }) => {
  await page.goto("./exampreparation/");
  await expect(page.getByRole("button", { name: "Crear mis juegos" })).toBeDisabled();
  await page.getByRole("button", { name: "Inglés" }).click();
  const search = page.getByRole("searchbox");
  const results = page.getByRole("list", { name: "Resultados" });
  await search.fill("gato");
  await results.getByRole("button", { name: "Añadir cat", exact: true }).first().click();
  await page.getByRole("button", { name: "Ciencias", exact: true }).click();
  await search.fill("tobillo");
  await results.getByRole("button", { name: "Añadir ankle", exact: true }).first().click();
  await page.getByRole("button", { name: "Ciencias Sociales" }).click();
  await search.fill("archipielago");
  await results.getByRole("button", { name: "Añadir archipelago", exact: true }).first().click();
  await expect(page.getByText("3 palabras seleccionadas")).toBeVisible();
  await page.getByRole("button", { name: "Quitar ankle" }).click();
  await page.getByRole("button", { name: "Quitar archipelago" }).click();
  await page.getByRole("link", { name: "Crear mis juegos" }).click();
  await expect(page).toHaveURL(/\/exampreparation\/games\/?$/);
  await expect(page.getByRole("button", { name: /Picture Match/ })).toHaveCount(0);
  await page.getByRole("button", { name: /See It, Hear It, Spell It/ }).click();
  await expect(page.getByText("Ronda 1 de 1")).toBeVisible();
  await page.getByRole("textbox", { name: "Escribe la palabra en inglés" }).fill("cat");
  await page.getByRole("button", { name: "Check" }).click();
  await page.getByRole("button", { name: /Continuar/ }).click();
  await expect(page.getByText("Juego completado")).toBeVisible();
  await page.getByRole("link", { name: "Editar mi lista" }).click();
  await expect(page.getByRole("button", { name: "Quitar cat" })).toBeVisible();
});

test("picture games play the illustrated subset of a mixed list", async ({ page }) => {
  await page.goto("./exampreparation/");
  await page.getByRole("button", { name: "Inglés" }).click();
  const search = page.getByRole("searchbox");
  const results = page.getByRole("list", { name: "Resultados" });
  for (const word of ["cat", "bird", "one", "two", "Monday"]) {
    await search.fill(word);
    await results.getByRole("button", { name: `Añadir ${word}`, exact: true }).first().click();
  }
  await page.getByRole("link", { name: "Crear mis juegos" }).click();
  await expect(page.getByText("En los juegos de imágenes practicarás 4 palabras de tu lista.")).toBeVisible();
  await page.getByRole("button", { name: /Picture Match/ }).click();
  const match = page.getByRole("region", { name: "Picture Match", exact: true });
  await expect(match.getByText("Ronda 1 de 4")).toBeVisible();
  await expect(match.getByRole("button", { name: "cat", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "bird", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "one", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "two", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "Monday", exact: true })).toHaveCount(0);

  await page.getByRole("button", { name: /Picture Drop/ }).click();
  const labels = page.getByRole("group", { name: "Palabras en inglés" });
  await expect(labels.getByRole("button")).toHaveCount(4);
  const pictures = page.getByRole("group", { name: "Dibujos para emparejar" });
  await labels.getByRole("button", { name: "cat", exact: true }).click();
  await pictures.getByRole("button", { name: /gato/ }).click();
  await labels.getByRole("button", { name: "bird", exact: true }).click();
  await pictures.getByRole("button", { name: /pájaro/ }).click();
  await labels.getByRole("button", { name: "one", exact: true }).click();
  await pictures.getByRole("button", { name: /uno/ }).click();
  await labels.getByRole("button", { name: "two", exact: true }).click();
  await pictures.getByRole("button", { name: /dos/ }).click();
  await expect(page.getByText("¡Genial! Has encontrado todas las parejas.")).toBeVisible();
});

test("all new number illustrations are used in Picture Match and Picture Drop", async ({ page }) => {
  test.setTimeout(120000);
  const words = ["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "one hundred"];
  const base = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";
  const imageUrl = (word: string) => new URL(`${base}/images/vocabulary/english/english-2-b1-s00/numbers/${word.replaceAll(" ", "-")}-review.webp`, page.url()).href;
  await page.goto("./exampreparation/");
  await page.getByRole("button", { name: "Inglés", exact: true }).click();
  await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption("english-2-b1-s00");
  const results = page.getByRole("list", { name: "Resultados" });
  for (const word of words) {
    await page.getByRole("searchbox").fill(word);
    await results.getByRole("button", { name: `Añadir ${word}`, exact: true }).click();
  }
  await page.getByRole("link", { name: "Crear mis juegos" }).click();
  await page.getByRole("button", { name: /Picture Match/ }).click();
  const match = page.getByRole("region", { name: "Picture Match", exact: true });
  for (const [index, word] of words.entries()) {
    await expect(match.getByText(`Ronda ${index + 1} de 27`, { exact: true })).toBeVisible();
    const picture = match.locator("img");
    await expect(picture).toHaveJSProperty("src", imageUrl(word));
    await expect(picture).toHaveJSProperty("complete", true);
    expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await match.getByRole("button", { name: word, exact: true }).click();
    await match.getByRole("button", { name: /^(Continuar|Next) →$/ }).click();
  }
  await expect(match.getByText("Juego completado", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: /Picture Drop/ }).click();
  const drop = page.getByRole("region", { name: "Picture Drop", exact: true });
  const seen = new Set<string>();
  for (let round = 0; round < 7; round++) {
    const cards = drop.locator("[data-picture]");
    const roundWords = await cards.evaluateAll((elements) => elements.map((element) => element.getAttribute("data-picture")!));
    for (const word of roundWords) {
      expect(words).toContain(word);
      expect(seen.has(word)).toBe(false);
      const card = drop.locator(`[data-picture="${word}"]`);
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator("img")).toHaveJSProperty("src", imageUrl(word));
      await expect(card.locator("img")).toHaveJSProperty("complete", true);
      expect(await card.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      await drop.getByRole("group", { name: "Palabras en inglés" }).getByRole("button", { name: word, exact: true }).click();
      await card.click();
      await expect(card).toBeDisabled();
      seen.add(word);
    }
    if (round < 6) await drop.getByRole("button", { name: "Siguiente ronda", exact: true }).click();
  }
  expect([...seen].sort()).toEqual([...words].sort());
  await expect(drop.getByText("¡Genial! Has encontrado todas las parejas.", { exact: true })).toBeVisible();
});

test("reviewed place, action and family illustrations load in Picture Match and Picture Drop", async ({ page }) => {
  test.setTimeout(120000);
  const entries = [
    ["class", "english-2-b1-s04", "class-review.webp"],
    ["palace", "english-2-b1-s04", "palace-review.webp"],
    ["world", "english-2-b1-s04", "world-review.webp"],
    ["eat", "english-2-b1-s04", "eat-review.webp"],
    ["restaurant", "english-2-b1-s05", "restaurant-review.webp"],
    ["night", "english-2-b1-s05", "night-review.webp"],
    ["do a puzzle", "english-2-b1-s05", "do-a-puzzle-review.webp"],
    ["treasure", "english-2-b1-s05", "treasure-review.webp"],
    ["bedroom", "english-2-b1-s05", "bedroom-review.webp"],
    ["climb a tree", "english-2-b1-s05", "climb-a-tree-review.webp"],
    ["read a comic", "english-2-b1-s05", "read-comics.webp"],
    ["grandmother / grandma", "english-2-b1-s00", "grandma.webp"],
  ] as const;
  const base = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";
  const imageUrl = (word: string) => {
    const entry = entries.find(([entryWord]) => entryWord === word);
    if (!entry) throw new Error(`Unexpected reviewed word: ${word}`);
    const [,, filename] = entry;
    const directory = filename === "grandma.webp"
      ? "english-2-b1-s09/general"
      : filename === "read-comics.webp"
        ? "english-2-b1-s05/general"
        : `${entry[1]}/general`;
    return new URL(`${base}/images/vocabulary/english/${directory}/${filename}`, page.url()).href;
  };
  const words = entries.map(([word]) => word);
  await page.goto("./exampreparation/");
  await page.getByRole("button", { name: "Inglés", exact: true }).click();
  let selectedUnit = "";
  const results = page.getByRole("list", { name: "Resultados" });
  for (const [word, unit] of entries) {
    if (unit !== selectedUnit) {
      await page.getByRole("combobox", { name: "Sección", exact: true }).selectOption(unit);
      selectedUnit = unit;
    }
    await page.getByRole("searchbox").fill(word);
    await results.getByRole("button", { name: `Añadir ${word}`, exact: true }).click();
  }
  await page.getByRole("link", { name: "Crear mis juegos" }).click();
  await page.getByRole("button", { name: /Picture Match/ }).click();
  const match = page.getByRole("region", { name: "Picture Match", exact: true });
  for (const [index, word] of words.entries()) {
    await expect(match.getByText(`Ronda ${index + 1} de ${words.length}`, { exact: true })).toBeVisible();
    const picture = match.locator("img");
    await expect(picture).toHaveJSProperty("src", imageUrl(word));
    await expect(picture).toHaveJSProperty("complete", true);
    expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await match.getByRole("button", { name: word, exact: true }).click();
    await match.getByRole("button", { name: /^(Continuar|Next) →$/ }).click();
  }
  await expect(match.getByText("Juego completado", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: /Picture Drop/ }).click();
  const drop = page.getByRole("region", { name: "Picture Drop", exact: true });
  const seen = new Set<string>();
  const rounds = Math.ceil(words.length / 4);
  for (let round = 0; round < rounds; round++) {
    const cards = drop.locator("[data-picture]");
    const roundWords = await cards.evaluateAll((elements) => elements.map((element) => element.getAttribute("data-picture")!));
    for (const word of roundWords) {
      expect(words).toContain(word);
      expect(seen.has(word)).toBe(false);
      const card = drop.locator(`[data-picture="${word}"]`);
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator("img")).toHaveJSProperty("src", imageUrl(word));
      await expect(card.locator("img")).toHaveJSProperty("complete", true);
      expect(await card.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      await drop.getByRole("group", { name: "Palabras en inglés" }).getByRole("button", { name: word, exact: true }).click();
      await card.click();
      await expect(card).toBeDisabled();
      seen.add(word);
    }
    if (round < rounds - 1) await drop.getByRole("button", { name: "Siguiente ronda", exact: true }).click();
  }
  expect([...seen].sort()).toEqual([...words].sort());
  await expect(drop.getByText("¡Genial! Has encontrado todas las parejas.", { exact: true })).toBeVisible();
});
