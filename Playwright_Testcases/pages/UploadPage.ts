import { Locator, Page } from '@playwright/test';

export class UploadPage {
  url = 'https://the-internet.herokuapp.com/upload';

  fileInput: Locator;
  uploadButton: Locator;
  uploadedHeading: Locator;
  uploadedFiles: Locator;

  constructor(page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
    this.uploadedHeading = page.getByRole('heading', { name: 'File Uploaded!' });
    this.uploadedFiles = page.locator('#uploaded-files');
  }
}
