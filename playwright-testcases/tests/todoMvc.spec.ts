// TC15: TodoMVC - Add new todos
// TC16: TodoMVC - Mark todo as completed
// TC17: TodoMVC - Delete a todo
// TC18: TodoMVC - Edit/rename a todo
// TC19: TodoMVC - Clear completed todos
// TC20: TodoMVC - Filter All/Active/Completed
// TC21: TodoMVC - Persistence across page refresh
// TC22: TodoMVC - Toggle all

import { test, expect } from '@playwright/test';
import { TodoMvcPage } from '../pages/TodoMvcPage';

test.describe('TodoMVC', () => {
  test('TC15 - TodoMVC - Add new todos', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Type "Buy milk" in the input and press Enter
    await todoMvcPage.newTodoInput.fill('Buy milk');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Type "Buy groceries" in the input and press Enter
    await todoMvcPage.newTodoInput.fill('Buy groceries');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 5: Verify the list has exactly 2 items
    await expect(todoMvcPage.todoItems).toHaveCount(2);

    // Step 6: Verify item texts are "Buy milk", "Buy groceries" in order
    await expect(todoMvcPage.todoLabels).toHaveText(['Buy milk', 'Buy groceries']);

    // Step 7: Close browser if the test passed
    await page.close();
  });

  test('TC16 - TodoMVC - Mark todo as completed', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add a todo named "Buy milk"
    await todoMvcPage.newTodoInput.fill('Buy milk');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Click the toggle checkbox of the "Buy milk" item
    await todoMvcPage.todoCheckboxes.click();

    // Step 5: Verify the "Buy milk" toggle is in checked state
    await expect(todoMvcPage.todoCheckboxes).toBeChecked();

    // Step 6: Verify footer shows "0 items left"
    await expect(todoMvcPage.todoCount).toContainText('0 items left');

    // Step 7: Close browser if the test passed
    await page.close();
  });

  test('TC17 - TodoMVC - Delete a todo', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add a todo named "Pay bills"
    await todoMvcPage.newTodoInput.fill('Pay bills');
    await todoMvcPage.newTodoInput.press('Enter');
    await expect(todoMvcPage.todoLabels).toHaveText('Pay bills');

    // Step 4: Hover on the "Pay bills" item
    await todoMvcPage.todoItems.hover();

    // Step 5: Click the "×" delete button that appears on hover
    await todoMvcPage.deleteButton.click();

    // Step 6: Verify "Pay bills" is no longer in the list
    await expect(todoMvcPage.todoItems).toHaveCount(0);

    // Step 7: Close browser if the test passed
    await page.close();
  });

  test('TC18 - TodoMVC - Edit/rename a todo', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add a todo named "Walk the dog"
    await todoMvcPage.newTodoInput.fill('Walk the dog');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Double-click on the "Walk the dog" label
    await todoMvcPage.todoLabels.dblclick();

    // Step 5: Clear the edit input and type "Walk the dog (30 min)"
    await todoMvcPage.editInput.clear();
    await todoMvcPage.editInput.fill('Walk the dog (30 min)');

    // Step 6: Press Enter to save
    await todoMvcPage.editInput.press('Enter');

    // Step 7: Verify the todo label now displays "Walk the dog (30 min)"
    await expect(todoMvcPage.todoLabels).toHaveText('Walk the dog (30 min)');

    // Step 8: Close browser if the test passed
    await page.close();
  });

  test('TC19 - TodoMVC - Clear completed todos', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add 3 todos: "Task A", "Task B", "Task C"
    await todoMvcPage.newTodoInput.fill('Task A');
    await todoMvcPage.newTodoInput.press('Enter');

    await todoMvcPage.newTodoInput.fill('Task B');
    await todoMvcPage.newTodoInput.press('Enter');

    await todoMvcPage.newTodoInput.fill('Task C');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Mark "Task B" as completed (nth starts from 0, so nth(1) is the 2nd item)
    await todoMvcPage.todoCheckboxes.nth(1).check();

    // Step 5: Mark "Task C" as completed
    await todoMvcPage.todoCheckboxes.nth(2).check();

    // Step 6: Click "Clear completed" button
    await todoMvcPage.clearCompletedButton.click();

    // Step 7: Verify only "Task A" remains in the list
    await expect(todoMvcPage.todoLabels).toHaveText(['Task A']);

    // Step 8: Verify footer shows "1 item left"
    await expect(todoMvcPage.todoCount).toContainText('1 item left');

    // Step 9: Close browser if the test passed
    await page.close();
  });

  test('TC20 - TodoMVC - Filter All/Active/Completed', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add 2 todos: "Alpha", "Beta"
    await todoMvcPage.newTodoInput.fill('Alpha');
    await todoMvcPage.newTodoInput.press('Enter');

    await todoMvcPage.newTodoInput.fill('Beta');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Mark "Beta" as completed (nth starts from 0, so nth(1) is the 2nd item)
    await todoMvcPage.todoCheckboxes.nth(1).check();

    // Step 5: Click "Active" filter and verify only "Alpha" is visible
    await todoMvcPage.activeFilter.click();
    await expect(todoMvcPage.todoLabels).toHaveText(['Alpha']);

    // Step 6: Click "Completed" filter and verify only "Beta" is visible
    await todoMvcPage.completedFilter.click();
    await expect(todoMvcPage.todoLabels).toHaveText(['Beta']);

    // Step 7: Click "All" filter and verify both "Alpha" and "Beta" are visible
    await todoMvcPage.allFilter.click();
    await expect(todoMvcPage.todoLabels).toHaveText(['Alpha', 'Beta']);

    // Step 8: Close browser if the test passed
    await page.close();
  });

  test('TC21 - TodoMVC - Persistence across page refresh', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add a todo named "Call mom"
    await todoMvcPage.newTodoInput.fill('Call mom');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Verify "Call mom" appears in the list
    await expect(todoMvcPage.todoLabels).toHaveText('Call mom');

    // Step 5: Reload the page
    await page.reload();

    // Step 6: Verify "Call mom" still exists in the list
    await expect(todoMvcPage.todoLabels).toHaveText('Call mom');

    // Step 7: Close browser if the test passed
    await page.close();
  });

  test('TC22 - TodoMVC - Toggle all', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const todoMvcPage = new TodoMvcPage(page);

    // Step 2: Navigate to https://todomvc.com/examples/react/dist/
    await page.goto(todoMvcPage.url);

    // Step 3: Add 2 todos: "Task One", "Task Two"
    await todoMvcPage.newTodoInput.fill('Task One');
    await todoMvcPage.newTodoInput.press('Enter');

    await todoMvcPage.newTodoInput.fill('Task Two');
    await todoMvcPage.newTodoInput.press('Enter');

    // Step 4: Check the "toggle all" checkbox
    await todoMvcPage.toggleAllCheckbox.check();

    // Step 5: Verify footer shows "0 items left"
    await expect(todoMvcPage.todoCount).toContainText('0 items left');

    // Step 6: Uncheck the "toggle all" checkbox
    await todoMvcPage.toggleAllCheckbox.uncheck();

    // Step 7: Verify footer shows "2 items left"
    await expect(todoMvcPage.todoCount).toContainText('2 items left');

    // Step 8: Close browser if the test passed
    await page.close();
  });
});
