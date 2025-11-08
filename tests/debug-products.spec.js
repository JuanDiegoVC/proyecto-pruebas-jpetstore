import { test, expect } from "@playwright/test";

test("Debug - Ver productos después de Angelfish", async ({ page }) => {
  await page.goto("https://petstore.octoperf.com/actions/Catalog.action");

  // Login
  await page.getByRole("link", { name: "Sign In" }).click();
  await page.locator('input[name="username"]').fill("j2ee");
  await page.locator('input[name="password"]').fill("j2ee");
  await page.locator('input[name="signon"]').click();

  // Seleccionar Fish
  await page.locator('#SidebarContent a[href*="categoryId=FISH"]').click();

  // Seleccionar Angelfish
  await page.locator("text=Angelfish").click();

  // Esperar a que cargue
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(2000);

  // Screenshot
  await page.screenshot({ path: "angelfish-products.png", fullPage: true });

  // Ver TODOS los enlaces de la página
  const allLinks = await page.locator("a").evaluateAll((links) =>
    links.map((link) => ({
      text: link.textContent?.trim(),
      href: link.getAttribute("href"),
    }))
  );

  console.log("\n=== TODOS LOS ENLACES ===");
  const filtered = allLinks.filter(
    (l) =>
      l.text &&
      l.text.length > 0 &&
      !l.text.includes("Sign In") &&
      !l.text.includes("Sign Out") &&
      !l.text.includes("My Account")
  );
  console.log(JSON.stringify(filtered, null, 2));

  // Buscar en tablas
  const tableContent = await page.locator("table").textContent();
  console.log("\n=== CONTENIDO DE TABLAS ===");
  console.log(tableContent);

  // Verificar si existe "Large Angelfish"
  const hasLarge = await page.locator("text=Large").count();
  console.log(
    `\n¿Contiene "Large"? ${hasLarge > 0 ? "SÍ" : "NO"} (${hasLarge} elementos)`
  );

  if (hasLarge > 0) {
    const largeTexts = await page
      .locator("text=Large")
      .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
    console.log("Textos con 'Large':", largeTexts);
  }
});
