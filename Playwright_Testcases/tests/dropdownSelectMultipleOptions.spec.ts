import { test, expect } from '../fixtures/baseTest';

// TC05: Dropdown - Select multiple options
test('TC05 - Dropdown - Select multiple options', async ({ page, multiSelectPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://output.jsbin.com/osebed/2
  // (runs on the local copy test-site/multiSelect.html: jsbin blocks automated browsers)
  await page.goto(multiSelectPage.url);

  // Step 3: Select "apple" and "banana" from #fruits
  await multiSelectPage.fruitsList.selectOption(['apple', 'banana']);

  // Step 4: Verify both "Apple" and "Banana" are selected
  await expect(multiSelectPage.selectedFruits).toHaveCount(2);
  await expect(multiSelectPage.appleOption).toHaveJSProperty('selected', true);
  await expect(multiSelectPage.bananaOption).toHaveJSProperty('selected', true);
});
