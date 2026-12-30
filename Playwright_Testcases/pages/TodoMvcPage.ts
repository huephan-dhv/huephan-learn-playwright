import { Locator, Page } from '@playwright/test';

export class TodoMvcPage {
  url = 'https://todomvc.com/examples/react/dist/';

  newTodoInput: Locator;
  todoItems: Locator;
  todoLabels: Locator;
  todoCheckboxes: Locator;
  deleteButton: Locator;
  editInput: Locator;
  toggleAllCheckbox: Locator;
  todoCount: Locator;
  allFilter: Locator;
  activeFilter: Locator;
  completedFilter: Locator;
  clearCompletedButton: Locator;

  constructor(page: Page) {
    this.newTodoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
    this.todoLabels = page.locator('.todo-list label');
    this.todoCheckboxes = page.locator('.todo-list .toggle');
    this.deleteButton = page.locator('.todo-list .destroy');
    this.editInput = page.locator('.todo-list .edit');
    this.toggleAllCheckbox = page.locator('main input[type="checkbox"]').first();
    this.todoCount = page.locator('.todo-count');
    this.allFilter = page.getByRole('link', { name: 'All', exact: true });
    this.activeFilter = page.getByRole('link', { name: 'Active', exact: true });
    this.completedFilter = page.getByRole('link', { name: 'Completed', exact: true });
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
  }
}
