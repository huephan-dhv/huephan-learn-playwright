// TC12: Download a single file
// TC13: Download multiple files

import fs from 'fs';
import { test, expect } from '@playwright/test';
import { DownloadPage } from '../pages/DownloadPage';
import { UploadPage } from '../pages/UploadPage';

test.describe('File Download', () => {
  test('TC12 - Download a single file', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const downloadPage = new DownloadPage(page);
    const uploadPage = new UploadPage(page);

    // Precondition: upload the file first, because the website deletes old files
    await page.goto(uploadPage.url);
    await uploadPage.fileInput.setInputFiles('testData/Jpeg_with_exif.jpeg');
    await uploadPage.uploadButton.click();
    await expect(uploadPage.uploadedHeading).toBeVisible();

    // Step 2: Navigate to https://the-internet.herokuapp.com/download
    await page.goto(downloadPage.url);

    // Step 3: Click on link "Jpeg_with_exif.jpeg"
    const downloadPromise = page.waitForEvent('download');
    await downloadPage.jpegLink.click();
    const download = await downloadPromise;

    // Step 4: Save downloaded file to download/Jpeg_with_exif.jpeg
    await download.saveAs('download/Jpeg_with_exif.jpeg');

    // Step 5: Verify file exists on local disk
    expect(fs.existsSync('download/Jpeg_with_exif.jpeg')).toBe(true);

    // Step 6: Close browser if the test passed
    await page.close();
  });

  test('TC13 - Download multiple files', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const downloadPage = new DownloadPage(page);
    const uploadPage = new UploadPage(page);

    // Precondition: upload the files first, because the website deletes old files
    await page.goto(uploadPage.url);
    await uploadPage.fileInput.setInputFiles('testData/doc.txt');
    await uploadPage.uploadButton.click();
    await expect(uploadPage.uploadedHeading).toBeVisible();

    await page.goto(uploadPage.url);
    await uploadPage.fileInput.setInputFiles('testData/bb.txt');
    await uploadPage.uploadButton.click();
    await expect(uploadPage.uploadedHeading).toBeVisible();

    // Step 2: Navigate to https://the-internet.herokuapp.com/download
    await page.goto(downloadPage.url);

    // Step 3: Download "doc.txt", save it and verify it exists on local disk
    const docPromise = page.waitForEvent('download');
    await downloadPage.docLink.click();
    const docDownload = await docPromise;
    await docDownload.saveAs('download/doc.txt');
    expect(fs.existsSync('download/doc.txt')).toBe(true);

    // Step 4: Download "bb.txt", save it and verify it exists on local disk
    const bbPromise = page.waitForEvent('download');
    await downloadPage.bbLink.click();
    const bbDownload = await bbPromise;
    await bbDownload.saveAs('download/bb.txt');
    expect(fs.existsSync('download/bb.txt')).toBe(true);

    // Step 5: Close browser if the test passed
    await page.close();
  });
});
