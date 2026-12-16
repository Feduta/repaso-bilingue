import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`account forms remain inactive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.getByRole("link", { name: "Iniciar sesión / Registrarse", exact: true }).click();
    await expect(page).toHaveURL(/\/login-register\/$/);
    await page.reload();
    await expect(page.getByRole("heading", { name: "Login or Register" })).toBeVisible();
    await expect(page.getByText(/Puedes jugar sin cuenta\. Tu progreso y tus estrellas se guardan en este navegador/)).toBeVisible();
    const form = page.getByRole("form", { name: "Sign In / Iniciar sesión", exact: true });
    await form.getByLabel("User Name / Nombre de usuario").fill("example-parent");
    await form.getByLabel("Password / Contraseña").fill("synthetic-password");
    await form.getByRole("button").click();
    await expect(page.getByText("Sign in is not connected yet.")).toBeVisible();
    await page.getByRole("button", { name: "Register / Registrarse", exact: true }).click();
    const registration = page.getByRole("form", { name: "Register / Registrarse", exact: true });
    await registration.getByLabel("User Name / Nombre de usuario").fill("Example parent");
    await registration.getByLabel("Crea una contraseña").fill("synthetic-password");
    await registration.getByLabel("Repite la contraseña").fill("different-password");
    await registration.getByRole("button").click();
    await expect(registration.getByRole("alert")).toHaveText("Las contraseñas no coinciden. Vuelve a escribirlas.");
    await registration.getByLabel("Repite la contraseña").fill("synthetic-password");
    await registration.getByRole("button").click();
    await expect(page.getByText("Account creation is not connected yet.")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
