import path from 'path';
import { pathToFileURL } from 'url';
import { Locator, Page } from '@playwright/test';

export class MultiSelectPage {
  readonly url = pathToFileURL(path.join(process.cwd(), 'test-site', 'multiSelect.html')).href;

  readonly fruitsList: Locator;
  readonly selectedFruits: Locator;
  readonly appleOption: Locator;
  readonly bananaOption: Locator;

  constructor(page: Page) {
    this.fruitsList = page.getByRole('listbox');
    this.selectedFruits = this.fruitsList.getByRole('option', { selected: true });
    this.appleOption = this.fruitsList.getByRole('option', { name: 'Apple' });
    this.bananaOption = this.fruitsList.getByRole('option', { name: 'Banana' });
  }
}
