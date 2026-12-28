import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { MultiSelectPage } from '../pages/MultiSelectPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { UploadPage } from '../pages/UploadPage';
import { TablesPage } from '../pages/TablesPage';
import { DragAndDropPage } from '../pages/DragAndDropPage';
import { HorizontalSliderPage } from '../pages/HorizontalSliderPage';
import { ContextMenuPage } from '../pages/ContextMenuPage';
import { DownloadPage } from '../pages/DownloadPage';

type Pages = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multiSelectPage: MultiSelectPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
  tablesPage: TablesPage;
  dragAndDropPage: DragAndDropPage;
  horizontalSliderPage: HorizontalSliderPage;
  contextMenuPage: ContextMenuPage;
  downloadPage: DownloadPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page));
  },
  dropdownPage: async ({ page }, use) => {
    await use(new DropdownPage(page));
  },
  multiSelectPage: async ({ page }, use) => {
    await use(new MultiSelectPage(page));
  },
  statusCodesPage: async ({ page }, use) => {
    await use(new StatusCodesPage(page));
  },
  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
  tablesPage: async ({ page }, use) => {
    await use(new TablesPage(page));
  },
  dragAndDropPage: async ({ page }, use) => {
    await use(new DragAndDropPage(page));
  },
  horizontalSliderPage: async ({ page }, use) => {
    await use(new HorizontalSliderPage(page));
  },
  contextMenuPage: async ({ page }, use) => {
    await use(new ContextMenuPage(page));
  },
  downloadPage: async ({ page }, use) => {
    await use(new DownloadPage(page));
  },
});

export { expect } from '@playwright/test';
