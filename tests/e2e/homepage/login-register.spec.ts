import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`account forms remain inactive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.getByRole("link", { name: "Iniciar sesión / Registrarse", exact: true }).click();
    await expect(page).toHaveURL(/\/login-register\/$/);
    await page.reload();
    await expect(page.getByRole("heading", { name: "Login or Register" })).toBeVisible();
    const form = page.getByRole("form", { name: "Sign In / Iniciar sesión", exact: true });
    await form.getByLabel("Email / Correo").fill("parent@example.com");
    await form.getByLabel("Password / Contraseña").fill("synthetic-password");
    await form.getByRole("button").click();
    await expect(page.getByText("Sign in is not connected yet.")).toBeVisible();
    await page.getByRole("button", { name: "Register / Registrarse", exact: true }).click();
    const registration = page.getByRole("form", { name: "Register / Registrarse", exact: true });
    await registration.getByLabel("Email / Correo").fill("invalid");
    await registration.getByRole("button").click();
    await expect(page.locator("#register-email-error")).toBeVisible();
    await registration.getByLabel("Email / Correo").fill("parent@example.com");
    await registration.getByLabel("User Name / Nombre de usuario").fill("Example parent");
    await expect(registration.getByLabel("Grade / Curso").locator("option")).toHaveCount(6);
    await registration.getByLabel("Grade / Curso").selectOption("2.º de Primaria");
    await expect(registration.getByLabel("School Name / Nombre de la escuela")).toHaveValue("AE School");
    await registration.getByRole("button").click();
    await expect(page.getByText("Account creation is not connected yet.")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
