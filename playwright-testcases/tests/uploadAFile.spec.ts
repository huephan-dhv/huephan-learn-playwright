// TC07: Upload a file

import { test, expect } from '@playwright/test';
import { UploadPage } from '../pages/UploadPage';

test('TC07 - Upload a file', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const uploadPage = new UploadPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/upload
  await page.goto(uploadPage.url);

  // Step 3: Attach the file testData/bb.txt to the file input
  await uploadPage.fileInput.setInputFiles('testData/bb.txt');

  // Step 4: Click on Upload button
  await uploadPage.uploadButton.click();

  // Step 5: Verify uploaded files list contains "bb.txt"
  await expect(uploadPage.uploadedFiles).toContainText('bb.txt');

  // Step 6: Close browser if the test passed
  await page.close();
});
