import { Locator, Page } from '@playwright/test';

export type TablePerson = {
  firstName: string;
  lastName: string;
  due: number;
};

export class TablesPage {
  readonly url = 'https://the-internet.herokuapp.com/tables';

  readonly table1: Locator;
  readonly table1Rows: Locator;

  constructor(page: Page) {
    this.table1 = page.locator('#table1');
    this.table1Rows = this.table1.locator('tbody tr');
  }

  // Columns of #table1: Last Name | First Name | Email | Due | Web Site | Action
  async getTable1People(): Promise<TablePerson[]> {
    const people: TablePerson[] = [];
    for (const row of await this.table1Rows.all()) {
      const cells = row.locator('td');
      people.push({
        lastName: (await cells.nth(0).innerText()).trim(),
        firstName: (await cells.nth(1).innerText()).trim(),
        due: parseFloat((await cells.nth(3).innerText()).replace(/[$,]/g, '')),
      });
    }
    return people;
  }

  // The #table1 row whose Due cell shows the given text, e.g. "$100.00"
  table1RowByDue(dueText: string): Locator {
    return this.table1Rows.filter({
      has: this.table1.page().locator('td:nth-child(4)', { hasText: dueText }),
    });
  }
}
