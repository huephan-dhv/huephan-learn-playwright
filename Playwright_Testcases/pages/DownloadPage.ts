import { Locator, Page } from '@playwright/test';
import { UploadPage } from './UploadPage';

export class DownloadPage {
  readonly url = 'https://the-internet.herokuapp.com/download';

  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  fileLink(fileName: string): Locator {
    return this.page.getByRole('link', { name: fileName, exact: true });
  }

  // The download list only shows files people have uploaded, and the site resets it.
  // Upload the file from test-data first when it is not listed, then come back to the download page.
  async ensureFileListed(fileName: string, sourcePath: string): Promise<void> {
    await this.page.goto(this.url);
    if ((await this.fileLink(fileName).count()) > 0) return;

    const uploadPage = new UploadPage(this.page);
    await this.page.goto(uploadPage.url);
    await uploadPage.fileInput.setInputFiles(sourcePath);
    await uploadPage.uploadButton.click();
    await uploadPage.uploadedHeading.waitFor();
  }
}
