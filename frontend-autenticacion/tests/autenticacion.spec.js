
import { test, expect } from "@playwright/test";

test("El usuario debe iniciar sesión correctamente", async ({ page }) => {

    await page.goto("/login");

    await page.getByLabel("Usuario").fill("usuario_prueba");

    await page.getByLabel("Contraseña").fill("123");

    await page.getByRole("button", { name: "Iniciar sesión" }).click();

    await expect(page).toHaveURL(/dashboard/);

});


test("El sistema debe rechazar una contraseña incorrecta", async ({ page }) => {

    await page.goto("/login");

    await page.getByLabel("Usuario").fill("usuario_prueba");

    await page.getByLabel("Contraseña").fill("ClaveIncorrecta");

    await page.getByRole("button", { name: "Iniciar sesión" }).click();

    await expect(page).toHaveURL(/login/);
});
