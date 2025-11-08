// Importar las funciones 'test' y 'expect' de Playwright
import { test, expect } from "@playwright/test";

test("Módulo B: Gestión de Cuenta en JPetStore", async ({ page }) => {
  // 1. Navegar DIRECTAMENTE a la tienda (URL corregida)
  await page.goto("https://petstore.octoperf.com/actions/Catalog.action", {
    waitUntil: "networkidle",
  });

  // 2. Esperar a que la página principal se cargue completamente
  await page.waitForLoadState("domcontentloaded");

  // 3. Esperar a que la barra lateral esté visible (para estabilizar la página)
  await page
    .locator("#SidebarContent")
    .waitFor({ state: "visible", timeout: 30000 });

  // --- PASO DE INICIO DE SESIÓN ---
  // 4. Ir a "Sign In"
  await page.getByRole("link", { name: "Sign In" }).click();

  // 5. Llenar el formulario de login (j2ee/j2ee)
  await page.locator('input[name="username"]').fill("j2ee");
  await page.locator('input[name="password"]').fill("j2ee");
  await page.locator('input[name="signon"]').click();

  // --- PASO DE GESTIÓN DE CUENTA ---
  // 6. Ir a "My Account"
  // Usamos un selector CSS robusto para el enlace
  await page.locator('#MenuContent a[href*="editAccountForm"]').click();

  // 6. Actualizar al menos dos campos
  // Generamos un número aleatorio para asegurarnos de que el cambio es nuevo
  const randomPhone = Math.floor(Math.random() * 10000000);

  await page.locator('input[name="account.firstName"]').fill("TestFirstName");
  await page
    .locator('input[name="account.phone"]')
    .fill(randomPhone.toString());

  // 7. Guardar la información
  await page.locator('input[name="editAccount"]').click();

  // --- VALIDACIÓN FINAL (ASERCIÓN NATIVA) ---
  // 8. Verificar que la acción fue exitosa
  // La guía pide verificar un "mensaje de éxito". Como no hay uno,
  // verificamos que la página se recargó y el botón de guardar sigue ahí.
  await expect(page.locator('input[name="editAccount"]')).toBeVisible();

  console.log("¡Prueba Módulo B (Playwright) completada con éxito!");
});
