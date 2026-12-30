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
  for (const word of ["cat", "bird", "one", "two"]) {
    await search.fill(word);
    await results.getByRole("button", { name: `Añadir ${word}`, exact: true }).first().click();
  }
  await page.getByRole("link", { name: "Crear mis juegos" }).click();
  await expect(page.getByText("En los juegos de imágenes practicarás 3 palabras de tu lista.")).toBeVisible();
  await page.getByRole("button", { name: /Picture Match/ }).click();
  const match = page.getByRole("region", { name: "Picture Match", exact: true });
  await expect(match.getByText("Ronda 1 de 3")).toBeVisible();
  await expect(match.getByRole("button", { name: "cat", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "bird", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "one", exact: true })).toBeVisible();
  await expect(match.getByRole("button", { name: "two", exact: true })).toHaveCount(0);

  await page.getByRole("button", { name: /Picture Drop/ }).click();
  const labels = page.getByRole("group", { name: "Palabras en inglés" });
  await expect(labels.getByRole("button")).toHaveCount(3);
  const pictures = page.getByRole("group", { name: "Dibujos para emparejar" });
  await labels.getByRole("button", { name: "cat", exact: true }).click();
  await pictures.getByRole("button", { name: /gato/ }).click();
  await labels.getByRole("button", { name: "bird", exact: true }).click();
  await pictures.getByRole("button", { name: /pájaro/ }).click();
  await labels.getByRole("button", { name: "one", exact: true }).click();
  await pictures.getByRole("button", { name: /uno/ }).click();
  await expect(page.getByText("¡Genial! Has encontrado todas las parejas.")).toBeVisible();
});
