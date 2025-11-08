import { test, expect } from "@playwright/test";

test("Debug - Ver elementos después de seleccionar Fish", async ({ page }) => {
  await page.goto("https://petstore.octoperf.com/actions/Catalog.action");

  // Login
  await page.getByRole("link", { name: "Sign In" }).click();
  await page.locator('input[name="username"]').fill("j2ee");
  await page.locator('input[name="password"]').fill("j2ee");
  await page.locator('input[name="signon"]').click();

  // Seleccionar Fish
  await page.locator('#SidebarContent a[href*="categoryId=FISH"]').click();

  // Esperar a que cargue la página
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(2000);

  // Capturar screenshot
  await page.screenshot({ path: "fish-page.png", fullPage: true });

  // Ver todos los enlaces
  const allLinks = await page.locator("a").evaluateAll((links) =>
    links.map((link) => ({
      text: link.textContent?.trim(),
      href: link.getAttribute("href"),
    }))
  );

  console.log("\n=== TODOS LOS ENLACES ===");
  console.log(
    JSON.stringify(
      allLinks.filter(
        (l) => l.text?.includes("Angelfish") || l.text?.includes("Angel")
      ),
      null,
      2
    )
  );

  // Buscar específicamente "Angelfish"
  const angelfishCount = await page
    .locator("a", { hasText: "Angelfish" })
    .count();
  console.log(`\nEnlaces con "Angelfish": ${angelfishCount}`);

  // Intentar diferentes selectores
  const selectors = [
    'a:has-text("Angelfish")',
    "text=Angelfish",
    'a:text("Angelfish")',
    "a >> text=Angelfish",
  ];

  for (const selector of selectors) {
    try {
      const count = await page.locator(selector).count();
      console.log(`Selector "${selector}": ${count} elementos`);
      if (count > 0) {
        const text = await page.locator(selector).first().textContent();
        console.log(`  Texto del primer elemento: "${text}"`);
      }
    } catch (error) {
      console.log(`Selector "${selector}": ERROR - ${error.message}`);
    }
  }
});
