import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures/baseTest';

// TC12: Download a single file
test('TC12 - Download a single file', async ({ page, downloadPage }) => {
  const fileName = 'Jpeg_with_exif.jpeg';
  const savePath = path.join(process.cwd(), 'download', fileName);
  fs.rmSync(savePath, { force: true });

  // Precondition: the file is listed on the download page (uploaded from test-data if missing)
  await downloadPage.ensureFileListed(fileName, path.join(process.cwd(), 'test-data', fileName));

  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/download
  await page.goto(downloadPage.url);

  // Step 3: Click on link "Jpeg_with_exif.jpeg"
  const downloadPromise = page.waitForEvent('download');
  await downloadPage.fileLink(fileName).click();
  const download = await downloadPromise;

  // Step 4: Save downloaded file to download/Jpeg_with_exif.jpeg
  await download.saveAs(savePath);

  // Step 5: Verify file exists on local disk
  expect(download.suggestedFilename()).toBe(fileName);
  expect(fs.existsSync(savePath)).toBe(true);
  expect(fs.statSync(savePath).size).toBeGreaterThan(0);
});
