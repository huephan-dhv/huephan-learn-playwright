// TC06: Hyperlink - Status codes navigation

import { test, expect } from '@playwright/test';
import { StatusCodesPage } from '../pages/StatusCodesPage';

test('TC06 - Hyperlink - Status codes navigation', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const statusCodesPage = new StatusCodesPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/status_codes
  await page.goto(statusCodesPage.url);

  // Step 3: Click on "200"
  await statusCodesPage.link200.click();

  // Step 4: Verify "200 status code" page appears
  await expect(statusCodesPage.message200).toBeVisible();

  // Step 5: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 6: Click on "301"
  await statusCodesPage.link301.click();

  // Step 7: Verify "301 status code" page appears
  await expect(statusCodesPage.message301).toBeVisible();

  // Step 8: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 9: Click on "404"
  await statusCodesPage.link404.click();

  // Step 10: Verify "404 status code" page appears
  await expect(statusCodesPage.message404).toBeVisible();

  // Step 11: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 12: Click on "500"
  await statusCodesPage.link500.click();

  // Step 13: Verify "500 status code" page appears
  await expect(statusCodesPage.message500).toBeVisible();

  // Step 14: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 15: Close browser if the test passed
  await page.close();
});
