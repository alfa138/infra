# Task Management Dashboard

A polished, RTL-compliant Task Management Dashboard built with Angular, following modern architectural standards and high-fidelity design specs.

## How to Run the Project

### 1. Prerequisites
- Node.js (v18 or higher)
- npm

### 2. Start the Mock Backend
The application uses `json-server` to mock the API.
```bash
# From the project root
npx json-server src/app/assets/db.json --port 3000
```
The API will be available at `http://localhost:3000`.

### 3. Run the Angular Application
```bash
# Install dependencies
npm install

# Start the dev server
npm start
```
Navigate to `http://localhost:4200`. 
**Login Credentials:** `alice@example.com` / `alice123` or `bob@example.com` / `bob123`.

---

## Architecture Decisions

### 1. Feature Based File Structure
The project is organized by feature (auth, tasks, etc.) instead of by file type.

This keeps related logic grouped together and makes the app easier to maintain as it grows. It also works well with lazy loading since each feature can stay relatively self-contained.

### 2. Angular Signals for local state
I used Angular Signals for component-level state management instead of relying heavily on BehaviorSubject patterns.

Signals felt cleaner for this use case, especially for derived state like task filtering and Kanban column updates. It also removes a lot of manual subscription handling.

### 3. Functional Interceptors & Guards
Authentication guards and interceptors were implemented using Angular’s APIs.
They’re simpler to read, require less boilerplate, and fit better with newer Angular patterns.

### 4. Custom UI Layer over Angular Material
While I used Angular Material as a foundation for accessibility and core logic, I applied some SCSS overrides and custom templates to better match the dashboard design.

## Future Improvements & Additions

If I had more time, I would focus on:

1.  **Drag & Drop (Kanban):** Implement `@angular/cdk/drag-drop` to allow users to move tasks between columns intuitively, which is standard for Kanban boards.
2.  **Robust Error Handling & Toasts:** Add a global error handling service with a more comprehensive "Toast" notification system for every API action.
3.  **Unit & E2E Testing:** Increase coverage using **Vitest** for services and **Cypress/Playwright** for the critical authentication and task creation flows.
4.  **Dark Mode Support:** Leverage CSS variables to provide a seamless dark mode toggle.
5.  **Task Sorting:** Add the ability to sort tasks within columns by title or priority.
6.  **User Profiles:** Allow users to edit their profile information and upload avatars.
7.  **Sub-tasks & Comments:** Add a detailed "Task View" to handle more complex project data.
8. **Real authentication service** Add a real authentication like JWT ot others.
9. **Optimistic UI Updates** A better UX would be optimistic updates for task creation, status changes, and deletion, with rollback handling if a request fails.
10. **Mobile Experience** The current layout is responsive, but the Kanban experience could be further optimized for smaller screens with swipe interactions or stacked board views.
11. **Undo Actions** Add temporary “Undo” support after deleting or updating tasks to improve usability and reduce accidental destructive actions.
12. **Real-Time Synchronization** If backed by a real API, WebSockets or SSE could keep task boards synchronized across multiple users/devices in real time.