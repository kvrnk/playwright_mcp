import { test, expect } from '@playwright/test';

// Test: Client Work navigation
// Scenario:
// 1. Navigate to https://www.epam.com/
// 2. Select "Services" from the header menu
// 3. Click the "Explore Our Client Work" link
// 4. Verify that the "Client Work" text is visible on the page

test('test - Client Work navigation', async ({ page }) => {
  // Step 1: Navigate to EPAM homepage
  await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

  // Step 2: Select "Services" from the header menu and click it
  const services = page.getByRole('link', { name: /Services/i }).first();
  if (await services.count() > 0) {
    await services.scrollIntoViewIfNeeded();
    // Use a safe click with fallback to element handle click to avoid overlays
    try {
      await services.click();
    } catch {
      const handle = await services.elementHandle();
      if (handle) {
        await page.evaluate(el => el.click(), handle);
        await handle.dispose();
      }
    }
  } else {
    throw new Error('Services link not found');
  }

  // Wait for Services page to load
  await page.waitForLoadState('networkidle');

  // Step 3: Click the "Explore Our Client Work" link
  const explore = page.getByRole('link', { name: /Explore Our Client Work|Explore our client work|Explore client work/i }).first();
  if (await explore.count() > 0) {
    await explore.scrollIntoViewIfNeeded();
    try {
      await explore.click();
    } catch {
      const handle = await explore.elementHandle();
      if (handle) {
        await page.evaluate(el => el.click(), handle);
        await handle.dispose();
      }
    }
  } else {
    // Fallback locator
    const fallback = page.locator('a:has-text("Explore Our Client Work"), a:has-text("Client Work")').first();
    if (await fallback.count() > 0) {
      await fallback.scrollIntoViewIfNeeded();
      try {
        await fallback.click();
      } catch {
        const handle = await fallback.elementHandle();
        if (handle) {
          await page.evaluate(el => el.click(), handle);
          await handle.dispose();
        }
      }
    } else {
      throw new Error('Explore Our Client Work link not found');
    }
  }

  // Step 4: Verify that the "Client Work" text is visible on the page
  await page.waitForSelector('text=Client Work', { timeout: 10000 });
  await expect(page.locator('text=Client Work')).toBeVisible();
});
