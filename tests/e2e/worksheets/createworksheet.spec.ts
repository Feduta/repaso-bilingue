import { expect, test } from "@playwright/test";

const basePath = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";

for (const width of [390, 768, 1280]) {
  test(`worksheet selection, activities and print layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${basePath}/createworksheet/`);
    await expect(page.getByRole("button", { name: "2. Actividades" })).toBeDisabled();
    await page.getByLabel("Sección", { exact: true }).selectOption("english-2-b1-s00");
    await page.getByLabel("Subsección", { exact: true }).selectOption("Animals");
    const available = page.getByRole("list", { name: "Vocabulario disponible" });
    for (const word of ["cat", "bird"]) {
      await available.getByRole("button", { name: `Añadir ${word}`, exact: true }).click();
    }
    await page.getByLabel("Inglés", { exact: true }).fill("river");
    await page.getByLabel("Español", { exact: true }).fill("río");
    await page.getByRole("button", { name: "Añadir palabra", exact: true }).click();
    await page.getByRole("button", { name: "2. Actividades" }).click();
    await page.getByRole("button", { name: /Ordenar letras/ }).click();
    await page.getByRole("button", { name: /Elegir la ortografía correcta/ }).click();
    await expect(page.getByText("Marca las palabras de geografía")).toHaveCount(0);
    await page.getByRole("button", { name: "Crear ficha", exact: true }).click();
    const paper = page.getByRole("article", { name: "Ficha imprimible" });
    await expect(paper).toContainText("revir");
    await expect(paper).toContainText("tac");
    await expect(paper).toContainText("drib");
    await expect(paper).toContainText("river");
    await page.getByRole("button", { name: "1. Vocabulario" }).click();
    await expect(page.getByRole("button", { name: "Quitar river" })).toBeVisible();
    await page.getByRole("button", { name: "2. Actividades" }).click();
    await page.getByRole("button", { name: /Ordenar letras/ }).click();
    await page.getByRole("button", { name: /Elegir la ortografía correcta/ }).click();
    for (const label of [/Emparejar imágenes/, /Completar letras/, /Escribir nombres de imágenes/]) {
      await page.getByRole("button", { name: label }).click();
    }
    await page.getByRole("button", { name: "Crear ficha", exact: true }).click();
    await expect(paper.locator("section")).toHaveCount(3);
    await expect(paper.locator("img")).toHaveCount(4);
    await expect.poll(() => paper.locator("img").evaluateAll((images) =>
      images.every((image) => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("header")).toBeHidden();
    await expect(page.getByRole("button", { name: "Imprimir / Guardar PDF" })).toBeHidden();
    await expect(paper).toBeVisible();
    await expect(page.locator(".chispitas-footer").getByRole("link", { name: "CC BY-SA 4.0" })).toBeVisible();
    const pdf = await page.pdf({ format: "A4", path: test.info().outputPath(`worksheet-${width}.pdf`) });
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  });
}

test("picture activities require images and custom duplicates are rejected", async ({ page }) => {
  await page.goto(`${basePath}/createworksheet/`);
  for (let i = 0; i < 2; i++) {
    await page.getByLabel("Inglés", { exact: true }).fill("river");
    await page.getByLabel("Español", { exact: true }).fill("río");
    await page.getByRole("button", { name: "Añadir palabra", exact: true }).click();
  }
  await expect(page.getByText("Esta palabra ya está en tu lista.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Palabras seleccionadas" }).locator("li")).toHaveCount(1);
  await page.getByRole("button", { name: "2. Actividades" }).click();
  await page.getByRole("button", { name: /Emparejar imágenes/ }).click();
  await page.getByRole("button", { name: /Inglés y español/ }).click();
  await expect(page.getByRole("button", { name: "Crear ficha", exact: true })).toBeDisabled();
});
