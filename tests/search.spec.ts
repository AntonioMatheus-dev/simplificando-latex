import { test, expect } from '@playwright/test';

test('pesquisa retorna resultados e fecha ao clicar fora', async ({ page }) => {
  await page.goto('http://localhost:4321');

  await page.fill('#content-search', 'instala');

  const results = page.locator('.search-result');
  await expect(results.first()).toBeVisible();

  await page.click('body');
  await expect(page.locator('.search-results')).toBeHidden();
});
