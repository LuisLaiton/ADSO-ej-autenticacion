import { test, expect } from "@playwright/test";

test("No debe permitir ingresar al dashboard sin autenticación", async ({ page }) => {

    await page.goto("/dashboard");

    await expect(page).toHaveURL(/login/);
});
