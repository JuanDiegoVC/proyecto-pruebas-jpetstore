import { test, expect } from "@playwright/test";

test("Debug - Probar URLs alternativas de JPetStore", async ({ page }) => {
  const urls = [
    "https://jpetstore.aspectran.com/actions/Catalog.action",
    "https://jpetstore.aspectran.com",
    "https://petstore.octoperf.com/actions/Catalog.action",
    "https://petstore.octoperf.com",
  ];

  for (const url of urls) {
    console.log(`\n--- Probando: ${url} ---`);
    try {
      const response = await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: 10000,
      });
      console.log(`Status: ${response?.status()}`);

      const title = await page.title();
      console.log(`Título: ${title}`);

      const sidebarExists = await page.locator("#SidebarContent").count();
      console.log(
        `¿Existe #SidebarContent? ${sidebarExists > 0 ? "SÍ ✓" : "NO ✗"}`
      );

      if (sidebarExists > 0) {
        console.log(`✓✓✓ ESTA URL FUNCIONA: ${url} ✓✓✓`);
        await page.screenshot({ path: `working-site-${Date.now()}.png` });
      }
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }
});
