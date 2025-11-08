// Importar las funciones 'test' y 'expect' de Playwright
import { test, expect } from "@playwright/test";

// Definir el bloque de prueba para el Módulo A
test("Módulo A: Compra Completa en JPetStore", async ({ page }) => {
  // 1. Navegar a la tienda (URL corregida)
  await page.goto("https://petstore.octoperf.com/actions/Catalog.action", {
    waitUntil: "networkidle",
  });

  // Esperamos a que la página principal se cargue completamente
  await page.waitForLoadState("domcontentloaded");

  // Esperamos a que la barra lateral (Fish, Dogs, etc.) esté visible
  // Usamos un timeout más largo y verificamos si existe primero
  await page
    .locator("#SidebarContent")
    .waitFor({ state: "visible", timeout: 30000 });

  // --- PASO DE INICIO DE SESIÓN ---
  // 3. Ir a "Sign In"
  // Localizador CSS para el enlace de Sign In
  await page.getByRole("link", { name: "Sign In" }).click();

  // 4. Llenar el formulario de login (j2ee/j2ee)
  // Usamos selectores de atributo 'name'
  await page.locator('input[name="username"]').fill("j2ee");
  await page.locator('input[name="password"]').fill("j2ee");
  await page.locator('input[name="signon"]').click();

  // --- PASO DE SELECCIÓN DE ARTÍCULO ---
  // 5. Seleccionar una categoría (ej. "Fish")
  // Localizador CSS que busca dentro de #SidebarContent
  await page.locator('#SidebarContent a[href*="categoryId=FISH"]').click();

  // 6. Seleccionar un tipo de pez (ej. "Angelfish")
  // Usar el selector text= que funciona correctamente
  await page.locator("text=Angelfish").click();

  // 7. Seleccionar un producto específico (ej. FI-SW-01 - Angelfish)
  await page.locator("text=FI-SW-01").click();

  // 8. Seleccionar un ítem específico (Large o Small)
  // Hacer clic en el primer "Add to Cart" disponible
  await page.locator("text=Add to Cart").first().click();

  // --- PASO DE CONFIRMACIÓN DEL PEDIDO ---
  // 9. Proceder al Checkout
  await page.locator("text=Proceed to Checkout").click();

  // 10. Continuar en el checkout (paso de dirección)
  await page.locator('input[name="newOrder"]').click();

  // 11. Confirmar el pedido (paso final)
  await page.locator("text=Confirm").click();

  // --- VALIDACIÓN FINAL (ASERCIÓN NATIVA) ---
  // 12. Verificar el mensaje de confirmación [cite: 27]
  // Este es el requisito clave de la guía [cite: 12]
  await expect(page.locator(".messages li")).toContainText(
    "Thank you, your order has been submitted."
  );

  console.log("¡Prueba Módulo A (Playwright) completada con éxito!");
});
