import path from 'path';
import { test, expect } from '../fixtures/baseTest';

// TC07: Upload a file
test('TC07 - Upload a file', async ({ page, uploadPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/upload
  await page.goto(uploadPage.url);

  // Step 3: Attach the file test-data/bb.txt to the file input
  const filePath = path.join(process.cwd(), 'test-data', 'bb.txt');
  await uploadPage.fileInput.setInputFiles(filePath);

  // Step 4: Click on Upload button
  await uploadPage.uploadButton.click();

  // Step 5: Verify uploaded files list contains "bb.txt"
  await expect(uploadPage.uploadedHeading).toBeVisible();
  await expect(uploadPage.uploadedFiles).toContainText('bb.txt');
});
