import { Locator, Page } from '@playwright/test';

export class DropdownPage {
  readonly url = 'https://the-internet.herokuapp.com/dropdown';

  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(page: Page) {
    this.dropdown = page.getByRole('combobox');
    this.selectedOption = this.dropdown.getByRole('option', { selected: true });
  }
}
