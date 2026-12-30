import { Locator, Page } from '@playwright/test';

export class DownloadPage {
  url = 'https://the-internet.herokuapp.com/download';

  jpegLink: Locator;
  docLink: Locator;
  bbLink: Locator;

  constructor(page: Page) {
    this.jpegLink = page.getByRole('link', { name: 'Jpeg_with_exif.jpeg', exact: true });
    this.docLink = page.getByRole('link', { name: 'doc.txt', exact: true });
    this.bbLink = page.getByRole('link', { name: 'bb.txt', exact: true });
  }
}
