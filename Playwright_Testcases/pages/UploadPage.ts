import { Locator, Page } from '@playwright/test';

export class UploadPage {
  readonly url = 'https://the-internet.herokuapp.com/upload';

  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedHeading: Locator;
  readonly uploadedFiles: Locator;

  constructor(page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
    this.uploadedHeading = page.getByRole('heading', { name: 'File Uploaded!' });
    this.uploadedFiles = page.locator('#uploaded-files');
  }
}
