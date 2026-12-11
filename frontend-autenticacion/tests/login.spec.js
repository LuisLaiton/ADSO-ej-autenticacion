import { test, expect } from "@playwright/test";

test("La aplicación debe mostrar el formulario de inicio de sesión", async ({ page }) => {
    await page.goto("/login");
    await expect(page).toHaveURL(/login/);
});
