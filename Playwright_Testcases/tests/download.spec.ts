import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures/baseTest';

// Screen: File Downloader - https://the-internet.herokuapp.com/download
test.describe('File Download', () => {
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

  // TC13: Download multiple files
  test('TC13 - Download multiple files', async ({ page, downloadPage }) => {
    const fileNames = ['doc.txt', 'bb.txt'];

    // Precondition: each file is listed on the download page (uploaded from test-data if missing)
    for (const fileName of fileNames) {
      await downloadPage.ensureFileListed(fileName, path.join(process.cwd(), 'test-data', fileName));
    }

    // Step 1: Open browser (opened by the Playwright page fixture)

    // Step 2: Navigate to https://the-internet.herokuapp.com/download
    await page.goto(downloadPage.url);

    // Step 3: For each filename in ["doc.txt", "bb.txt"]:
    for (const fileName of fileNames) {
      const savePath = path.join(process.cwd(), 'download', fileName);
      fs.rmSync(savePath, { force: true });

      // Step 3.1: Click on the link with that filename
      const downloadPromise = page.waitForEvent('download');
      await downloadPage.fileLink(fileName).click();
      const download = await downloadPromise;

      // Step 3.2: Save downloaded file to download/<filename>
      await download.saveAs(savePath);

      // Step 3.3: Verify file exists on local disk
      expect(download.suggestedFilename()).toBe(fileName);
      expect(fs.existsSync(savePath)).toBe(true);
      expect(fs.statSync(savePath).size).toBeGreaterThan(0);
    }
  });
});
