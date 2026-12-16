import { expect, test } from "@playwright/test";

for (const path of ["/", "/contact/", "/about/"]) {
  test(`legal links are available from ${path}`, async ({ page }) => {
    await page.goto(path);
    const legal = page.getByRole("navigation", { name: "Información legal" });
    await expect(legal.getByRole("link")).toHaveCount(3);
    await legal.getByRole("link", { name: "Privacidad" }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await expect(page.getByRole("heading", { name: "Privacidad" })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("navigation", { name: "Información legal" })).toBeVisible();
  });
}

test("legal links stay out of Star Shop", async ({ page }) => {
  await page.goto("/starshop/");
  await expect(page.getByRole("navigation", { name: "Información legal" })).toHaveCount(0);
});

test("all legal destinations open from Home", async ({ page }) => {
  test.setTimeout(60_000);
  for (const [label, path, heading] of [
    ["Aviso legal", "/aviso-legal/", "Aviso legal"],
    ["Privacidad", "/privacy/", "Privacidad"],
    ["Cookies y almacenamiento", "/cookies/", "Cookies y almacenamiento local"],
  ] as const) {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Información legal" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`${path.replaceAll("/", "\\/")}$`), { timeout: 20_000 });
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
});
