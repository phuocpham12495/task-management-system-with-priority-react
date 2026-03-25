## [TC001.001] Create a new task with valid title and description
**Preconditions:** User is on the task list page.

**Steps:**
1. Click the 'Add New Task' button.
2. Enter 'My First Task' into the Title field.
3. Enter 'This is a detailed description for my first task.' into the Description field.
4. Click the 'Save' or 'Create Task' button.

**Expected Result:** A new task titled 'My First Task' with the provided description appears in the task list.

---

## [TC001.002] Attempt to create a task with an empty title
**Preconditions:** User is on the task list page.

**Steps:**
1. Click the 'Add New Task' button.
2. Leave the Title field empty.
3. Enter 'Description without a title' into the Description field.
4. Click the 'Save' or 'Create Task' button.

**Expected Result:** An error message 'Task title cannot be empty' is displayed, and the task is not created.

---

## [TC001.003] Create a new task with a title and empty description
**Preconditions:** User is on the task list page.

**Steps:**
1. Click the 'Add New Task' button.
2. Enter 'Task with No Description' into the Title field.
3. Leave the Description field empty.
4. Click the 'Save' or 'Create Task' button.

**Expected Result:** A new task titled 'Task with No Description' appears in the task list with an empty or default description.

---

## [TC002.001] View an empty task list
**Preconditions:** No tasks have been created in the application.

**Steps:**
1. Navigate to the application's main task list page.

**Expected Result:** The task list displays an empty state message (e.g., 'No tasks yet, add one!') and no tasks are shown.

---

## [TC002.002] View a list with multiple tasks displaying all details
**Preconditions:** Multiple tasks with varying titles, descriptions, priorities, due dates, and completion statuses exist.

**Steps:**
1. Navigate to the application's main task list page.

**Expected Result:** All created tasks are displayed. For each task, its title, description, priority (e.g., 'High'), due date (e.g., '2023-12-31'), and completion status (e.g., checkbox/icon) are clearly visible.

---

## [TC003.001] Edit an existing task's title and description
**Preconditions:** A task named 'Original Task' with a description 'Initial description' exists in the list.

**Steps:**
1. Locate 'Original Task' in the list and click its 'Edit' button or icon.
2. Change the Title field to 'Updated Task Title'.
3. Change the Description field to 'This description has been updated.'
4. Click the 'Save' or 'Update Task' button.

**Expected Result:** The task 'Original Task' is updated to 'Updated Task Title' with the new description, and these changes are reflected in the task list.

---

## [TC003.002] Attempt to save an edited task with an empty title
**Preconditions:** A task named 'Editable Task' exists in the list.

**Steps:**
1. Locate 'Editable Task' in the list and click its 'Edit' button or icon.
2. Delete all text from the Title field, making it empty.
3. Change the Description field to 'New description for empty title test'.
4. Click the 'Save' or 'Update Task' button.

**Expected Result:** An error message 'Task title cannot be empty' is displayed, and the task's title remains unchanged from 'Editable Task'.

---

## [TC003.003] Edit an existing task's priority (US005 integration)
**Preconditions:** A task named 'Task for Priority Edit' with 'Low' priority exists.

**Steps:**
1. Locate 'Task for Priority Edit' and click 'Edit'.
2. Change the Priority dropdown/selector from 'Low' to 'High'.
3. Click 'Save' or 'Update Task'.

**Expected Result:** The task 'Task for Priority Edit' now displays 'High' priority in the task list.

---

## [TC003.004] Edit an existing task's due date (US006 integration)
**Preconditions:** A task named 'Task for Due Date Edit' with due date '2023-10-20' exists.

**Steps:**
1. Locate 'Task for Due Date Edit' and click 'Edit'.
2. Change the Due Date field to '2023-11-15'.
3. Click 'Save' or 'Update Task'.

**Expected Result:** The task 'Task for Due Date Edit' now displays '2023-11-15' as its due date in the task list.

---

## [TC004.001] Delete a single task with confirmation
**Preconditions:** A task named 'Task to Be Deleted' exists in the list.

**Steps:**
1. Locate 'Task to Be Deleted' in the list.
2. Click the 'Delete' button or icon associated with the task.
3. Confirm deletion when the confirmation prompt appears (e.g., click 'Yes' or 'Confirm').

**Expected Result:** The task 'Task to Be Deleted' is removed from the task list.

---

## [TC004.002] Cancel task deletion from the confirmation prompt
**Preconditions:** A task named 'Task Not to Be Deleted' exists in the list.

**Steps:**
1. Locate 'Task Not to Be Deleted' in the list.
2. Click the 'Delete' button or icon associated with the task.
3. Click 'Cancel' or 'No' on the confirmation prompt.

**Expected Result:** The task 'Task Not to Be Deleted' remains in the task list, and the confirmation prompt closes.

---

## [TC005.001] Create a new task with 'High' priority
**Preconditions:** User is on the task creation page.

**Steps:**
1. Click 'Add New Task'.
2. Enter 'High Priority Task' as the Title.
3. Select 'High' from the Priority dropdown/selector.
4. Click 'Save'.

**Expected Result:** A new task titled 'High Priority Task' appears in the list, clearly displaying 'High' as its priority.

---

## [TC005.002] Change an existing task's priority from Low to Medium
**Preconditions:** A task named 'My Priority Task' with 'Low' priority exists.

**Steps:**
1. Locate 'My Priority Task' and click 'Edit'.
2. Change the Priority dropdown/selector from 'Low' to 'Medium'.
3. Click 'Save'.

**Expected Result:** The task 'My Priority Task' now displays 'Medium' priority in the task list.

---

## [TC006.001] Create a new task with a future due date
**Preconditions:** User is on the task creation page.

**Steps:**
1. Click 'Add New Task'.
2. Enter 'Future Deadline Task' as the Title.
3. Select a future date (e.g., tomorrow's date) using the date picker for the Due Date.
4. Click 'Save'.

**Expected Result:** A new task titled 'Future Deadline Task' appears in the list, clearly displaying the selected future due date.

---

## [TC006.002] Change an existing task's due date to 'Today'
**Preconditions:** A task named 'My Date Task' with a due date '2023-12-31' exists.

**Steps:**
1. Locate 'My Date Task' and click 'Edit'.
2. Change the Due Date field to today's date using the date picker.
3. Click 'Save'.

**Expected Result:** The task 'My Date Task' now displays today's date as its due date in the task list.

---

## [TC007.001] Mark an incomplete task as complete
**Preconditions:** An incomplete task named 'Task to Complete' exists in the list.

**Steps:**
1. Locate 'Task to Complete' in the task list.
2. Click the 'Mark as Complete' checkbox/button associated with 'Task to Complete'.

**Expected Result:** The task 'Task to Complete' visually indicates its completion (e.g., strikethrough text, a checked checkbox, or a 'Completed' badge).

---

## [TC007.002] Mark a completed task as incomplete (reopen)
**Preconditions:** A completed task named 'Completed Task to Reopen' exists in the list.

**Steps:**
1. Locate 'Completed Task to Reopen' in the task list (ensure completed tasks are visible).
2. Click the 'Mark as Incomplete' checkbox/button (e.g., uncheck the checkbox) associated with 'Completed Task to Reopen'.

**Expected Result:** The task 'Completed Task to Reopen' visually reverts to an incomplete state (e.g., strikethrough removed, checkbox unchecked).

---

## [TC008.001] Verify visual reminder for a task due within 24 hours
**Preconditions:** A task named 'Urgent Task' is created with a due date set for less than 24 hours from the current time. The application is open.

**Steps:**
1. Navigate to the task list page.
2. Observe the 'Urgent Task' entry.

**Expected Result:** The 'Urgent Task' is visually highlighted (e.g., with a different background color, a prominent icon, or bold text) to indicate its approaching due date.

---

## [TC008.002] Verify no reminder for a task due far in the future
**Preconditions:** A task named 'Future Task' is created with a due date set for more than 24 hours in the future. The application is open.

**Steps:**
1. Navigate to the task list page.
2. Observe the 'Future Task' entry.

**Expected Result:** The 'Future Task' is displayed normally without any special visual highlighting or intrusive reminders.

---

## [TC009.001] Filter tasks by 'High' priority
**Preconditions:** Multiple tasks exist, including at least one with 'High' priority and others with 'Medium'/'Low' priority.

**Steps:**
1. Navigate to the task list page.
2. Locate the filter options and select 'Priority' -> 'High'.

**Expected Result:** Only tasks with 'High' priority are displayed in the task list. All other tasks are hidden.

---

## [TC009.002] Filter tasks by 'Completed' status
**Preconditions:** Multiple tasks exist, including at least one marked as complete and others incomplete.

**Steps:**
1. Navigate to the task list page.
2. Locate the filter options and select 'Completion Status' -> 'Completed'.

**Expected Result:** Only tasks marked as 'Completed' are displayed in the task list. All incomplete tasks are hidden.

---

## [TC009.003] Sort tasks by 'Due Date: Soonest First'
**Preconditions:** Multiple tasks exist with varying due dates (e.g., one due today, one tomorrow, one next week).

**Steps:**
1. Navigate to the task list page.
2. Locate the sort options and select 'Due Date' -> 'Soonest First'.

**Expected Result:** Tasks are reordered such that the task with the earliest due date appears at the top, followed by tasks with progressively later due dates.

---

## [TC009.004] Sort tasks by 'Priority: High to Low'
**Preconditions:** Multiple tasks exist with varying priorities (High, Medium, Low).

**Steps:**
1. Navigate to the task list page.
2. Locate the sort options and select 'Priority' -> 'High to Low'.

**Expected Result:** Tasks are reordered such that all 'High' priority tasks appear first, followed by 'Medium', then 'Low' priority tasks.

---

## [TC009.005] Apply both filter and sort options
**Preconditions:** Multiple tasks exist with varying priorities, due dates, and completion statuses (e.g., High-priority incomplete task due today, Medium-priority complete task due next week, etc.).

**Steps:**
1. Navigate to the task list page.
2. Select filter 'Priority' -> 'High'.
3. Then, select sort 'Due Date' -> 'Soonest First'.

**Expected Result:** Only 'High' priority tasks are displayed, and these tasks are sorted by their due dates, with the soonest due date appearing first among the high-priority tasks.

---

## [TC009.006] Clear all filters and sorts
**Preconditions:** Filters and sorting options are currently applied to the task list.

**Steps:**
1. Navigate to the task list page.
2. Apply any filter (e.g., 'High Priority').
3. Apply any sort (e.g., 'Due Date: Soonest First').
4. Locate and click the 'Clear Filters/Sorts' or 'Reset' button.

**Expected Result:** All tasks are displayed in their default order, and no filters or sort options are active.