## Technical Specification: Task Management System with Priority

### 1. Introduction
This document outlines the technical specifications for a Task Management System. The application will allow users to manage their to-do lists, assign priority levels, set due dates, mark tasks as complete, and receive reminders. The system will be built using React for the frontend, Node.js with Express for the backend, and SQLite as the database. There will be no user authentication or authorization in this version.

### 2. Architecture
The application will follow a client-server architecture:
*   **Frontend (Client):** A Single Page Application (SPA) built with React, responsible for user interaction and displaying task data.
*   **Backend (Server):** A RESTful API built with Node.js and Express, responsible for handling data persistence, business logic, and serving data to the frontend.
*   **Database:** An SQLite database for storing task information.

```
+------------------+                   +------------------+                    +-----------------+
|    React Client  |  <--- REST API --->  |  Node.js Express |  <--- SQL Queries --->  |    SQLite DB    |
|   (Browser/SPA)  |                   |      Backend     |                    | (tasks table)   |
+------------------+                   +------------------+                    +-----------------+
```

### 3. Technologies
*   **Frontend:** React (create-react-app or Vite), JavaScript (ES6+), HTML5, CSS3.
*   **Backend:** Node.js, Express.js.
*   **Database:** SQLite3 (via `sqlite3` or `better-sqlite3` Node.js package).
*   **Development Tools:** npm/yarn, Git.

### 4. Database Design (SQLite)
**Table: `tasks`**
*   `id`: INTEGER PRIMARY KEY AUTOINCREMENT (Unique identifier for the task)
*   `title`: TEXT NOT NULL (Task title)
*   `description`: TEXT (Optional detailed description of the task)
*   `priority`: TEXT NOT NULL DEFAULT 'Medium' (e.g., 'Low', 'Medium', 'High')
*   `dueDate`: TEXT (ISO 8601 format, e.g., 'YYYY-MM-DDTHH:mm:ss.sssZ', nullable)
*   `completedAt`: TEXT (ISO 8601 format, nullable, timestamp when task was completed)
*   `createdAt`: TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP (Timestamp when task was created)
*   `updatedAt`: TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP (Timestamp when task was last updated)

**Schema Definition (SQL):**
```sql
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK(priority IN ('Low', 'Medium', 'High')),
    dueDate TEXT,
    completedAt TEXT,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Backend API (Node.js/Express)
All API endpoints will be prefixed with `/api`. Data will be exchanged in JSON format.

**Middleware:**
*   `express.json()`: For parsing JSON request bodies.
*   CORS middleware: To allow requests from the React frontend (e.g., `cors` package).

**API Endpoints:**

1.  **GET /api/tasks**
    *   **Description:** Retrieves all tasks, optionally filtered and sorted.
    *   **Query Parameters (Optional):**
        *   `priority`: Filter by priority (e.g., `?priority=High`)
        *   `status`: Filter by completion status (e.g., `?status=completed`, `?status=pending`)
        *   `sortBy`: Field to sort by (e.g., `?sortBy=dueDate`, `?sortBy=priority`, `?sortBy=createdAt`)
        *   `sortOrder`: Sort order (`asc` or `desc`, default `asc`)
    *   **Response:** `200 OK` with an array of task objects.
    ```json
    [
        { "id": 1, "title": "Buy groceries", "description": "Milk, eggs, bread", "priority": "High", "dueDate": "2023-12-31T12:00:00Z", "completedAt": null, "createdAt": "2023-12-20T10:00:00Z", "updatedAt": "2023-12-20T10:00:00Z" }
    ]
    ```

2.  **GET /api/tasks/:id**
    *   **Description:** Retrieves a single task by its ID.
    *   **Path Parameters:** `id` (INTEGER)
    *   **Response:** `200 OK` with the task object, or `404 Not Found` if task doesn't exist.

3.  **POST /api/tasks**
    *   **Description:** Creates a new task.
    *   **Request Body:**
        ```json
        { "title": "New Task", "description": "Details...", "priority": "Medium", "dueDate": "2024-01-15T09:00:00Z" }
        ```
    *   **Response:** `201 Created` with the newly created task object (including `id`, `createdAt`, `updatedAt`).
    *   **Error:** `400 Bad Request` if `title` is missing.

4.  **PUT /api/tasks/:id**
    *   **Description:** Updates an existing task by its ID.
    *   **Path Parameters:** `id` (INTEGER)
    *   **Request Body:** (Partial updates are allowed; only provided fields will be updated)
        ```json
        { "title": "Updated Task Title", "priority": "High", "completedAt": "2023-12-25T14:30:00Z" }
        ```
    *   **Response:** `200 OK` with the updated task object, or `404 Not Found` if task doesn't exist.
    *   **Error:** `400 Bad Request` if `title` is explicitly set to empty string.

5.  **DELETE /api/tasks/:id**
    *   **Description:** Deletes a task by its ID.
    *   **Path Parameters:** `id` (INTEGER)
    *   **Response:** `204 No Content` on successful deletion, or `404 Not Found` if task doesn't exist.

### 6. Frontend (React)

**Components:**
*   **`App`:** Main container, handles routing (if any) and global state.
*   **`TaskList`:** Displays a list of `TaskItem` components, handles filtering and sorting controls.
*   **`TaskItem`:** Displays individual task details, includes actions (edit, delete, mark complete).
*   **`TaskForm`:** Used for creating new tasks and editing existing ones. Handles input validation.
*   **`FilterSortControls`:** Provides UI elements for filtering by priority, status, and sorting by various criteria.

**State Management:**
*   React's Context API or local component state for simpler state management.
*   `useState` and `useEffect` hooks for managing component-level state and side effects (e.g., fetching data).

**Data Fetching:**
*   Use `fetch` API or `axios` for making HTTP requests to the Node.js backend.

**Reminders:**
*   Client-side implementation: Tasks with `dueDate` approaching (e.g., within 24 hours, or already past due) will be visually highlighted in the `TaskList` component.
*   Optional: Browser Notification API could be used for simple, non-persistent reminders if the browser tab is open, but this might be considered out of scope for a basic 