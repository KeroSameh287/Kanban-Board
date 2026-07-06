<div align="center">

# 🗂️ Kanban Board — Task Manager

**Organize your work, one card at a time**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-View_Project-6366f1?style=for-the-badge&labelColor=f8fafc)](https://kerosameh287.github.io/Kanban-Board/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/KeroSameh287/Kanban-Board)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 📌 About

**Kanban Board** is a fully functional Trello-style task manager with three columns — To Do, In Progress, and Completed. Tasks persist across sessions via `localStorage`, support priorities, due dates, and descriptions, and can be moved between columns with a single click.

> A TypeScript-powered Kanban board with full CRUD, smart due-date logic, real-time time-ago display, and persistent localStorage state — built with zero external state libraries.

---

## ✨ Technical Highlights

### 1. TypeScript — Strict Interfaces & Type Safety

The entire app is written in TypeScript with strict interface contracts. Every task object, component function, and button action type is explicitly typed — catching bugs at compile time rather than runtime.

```ts
export interface IDataObj {
  id: number;
  title: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string | null;
  createDate: string;
  description?: string | null;
}

export type BtnModalType = 'add' | 'update';
```

The `helpVar` tuple holds edit context with a `Partial` union type, allowing the same modal to handle both add and update flows.

---

### 2. LocalStorage Persistence — Zero Backend

All task data lives in `localStorage` as a JSON object with three arrays. On every mutation (add, edit, delete, move), the state is serialized and saved immediately.

```ts
const allData: Interfaces.ITask = JSON.parse(
  localStorage.getItem('kanban') || 'null'
) || { todo: [], inProgress: [], completed: [] };

function updateData(): void {
  localStorage.setItem('kanban', JSON.stringify(allData));
}
```

Refreshing the page restores the exact board state — no server, no database.

---

### 3. Component Architecture — Pure Functions Return HTML Strings

UI components are isolated in `component.ts` as pure functions that return HTML strings. This separates rendering logic from business logic and makes each badge, button, and empty state independently testable.

```ts
const component = {
  emptyTask: emptyTask,
  priorityBadge: { low, medium, highPriority, done, dueSoon, overdue },
  actionButtons:  { todo, inProgress, completed },
};
```

The main `display()` function calls these components and injects the results into the DOM via `innerHTML` — a full re-render on every state change.

---

### 4. Smart Due Date Logic

Three distinct badge states are computed from the due date on every render — no stored flags, purely derived from the current date at display time.

```ts
function getTaskBadge(dueDate, key): string[] {
  const today = +new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const due   = +dueDate.replace(/-/g, '');

  if (due < today)              return [component.priorityBadge.overdue()];
  if (due === today && key !== 'completed') return [component.priorityBadge.dueSoon()];
  if (key === 'completed')      return [component.priorityBadge.done()];
}
```

Tasks past their due date show **Overdue** in red, tasks due today show **Due Soon** in orange, and completed tasks always show **Done** in green regardless of date.

---

### 5. Real-Time `timeAgo()` Display

Every card shows a human-readable "time since created" string computed fresh on each render — no stored display strings, just ISO dates in the data.

```ts
function timeAgo(createDate: string): string {
  const diffSec = Math.floor((Date.now() - new Date(createDate).getTime()) / 1000);
  if (diffSec < 60)   return 'Just now';
  if (diffMin < 60)   return `${diffMin}m ago`;
  if (diffHour < 24)  return `${diffHour}h ago`;
  if (diffDay < 7)    return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  ...
}
```

---

### 6. Dual-Mode Modal — Add & Edit from the Same Form

The Bootstrap Modal serves both "Add Task" and "Edit Task" without duplication. A `data-action-type` attribute on the submit button toggles between the two flows, and a `helpVar` tuple stores the edit context (object reference, column key, array index).

```ts
if (addTask.getAttribute('data-action-type') === 'add') {
  saveNewTask(data);
} else {
  data.id = helpVar[0]!.id;
  data.createDate = helpVar[0]!.createDate;
  allData[helpVar[1]!][helpVar[2]!] = data;  // in-place update
}
```

---

### 7. OKLCH Color System

The design system uses OKLCH for all color tokens — giving perceptually consistent badge colors across priority levels, statuses, and interactive states.

```css
--color-amber-500: oklch(76.9% 0.188 70.08);
--color-emerald-600: oklch(59.6% 0.145 163.225);
--color-indigo-500: oklch(58.5% 0.233 277.117);
```

---

### 8. Toast Notification — CSS-Only Animation

Task confirmations (add / update) trigger a slide-in toast built entirely with CSS transitions — no JavaScript animation libraries.

```css
.toast-notification {
  opacity: 0;
  transform: translateX(110%);
  transition: all 0.4s ease;
}
.toast-notification.show {
  opacity: 1;
  transform: translateX(0);
}
```

The JS side only toggles the `.show` class and sets a `setTimeout` to remove it after 3 seconds.

---

## 🧩 Features

| Feature | Description |
|---|---|
| **3-Column Board** | To Do · In Progress · Completed with live task counts |
| **Add Task** | Title (validated), priority, due date, description |
| **Edit Task** | Pre-filled modal, in-place array update |
| **Delete Task** | Instant removal with state sync |
| **Move Tasks** | One-click transition buttons between any two columns |
| **Priority Badges** | Low · Medium · High with color-coded indicators |
| **Due Date Badges** | Overdue · Due Soon · Done — computed on render |
| **Time Ago** | Live human-readable creation timestamp |
| **LocalStorage** | Full persistence across page refreshes |
| **Toast Feedback** | Slide-in confirmation on add / update |

---

## 🛠️ Built With

- **TypeScript** — Strict interfaces, union types, generics
- **Bootstrap 5** — Grid · Modal · Form components
- **CSS3** — OKLCH color system · Transitions · Custom properties
- **Font Awesome 6** — Icon library
- **localStorage API** — Client-side persistence

---

## 🚀 Getting Started

```bash
git clone https://github.com/KeroSameh287/Kanban-Board.git
cd Kanban-Board
# Open index.html in your browser
```

Or visit the [Live Demo](https://kerosameh287.github.io/Kanban-Board/) directly.

---

<div align="center">
  Built with ❤️ by <strong>Kerelos Sameh</strong>
</div>
