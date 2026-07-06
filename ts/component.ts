import * as Interfaces from './interface.js';

// !
interface IComponent {
   emptyTask: () => string;
   priorityBadge: IPriorityBadge;
   actionButtons: IActionButtons;
}
interface IActionButtons {
   todo: (id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask) => string;
   inProgress: (id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask) => string;
   completed: (id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask) => string;
}
interface IPriorityBadge {
   low: () => string;
   medium: () => string;
   highPriority: () => string;
   done: () => string;
   dueSoon: () => string;
   overdue: () => string;
}

// !
const component: IComponent = {
   emptyTask: emptyTask,
   priorityBadge: {
      low: lowBadge,
      medium: mediumBadge,
      highPriority: highPriorityBadge,
      done: doneBadge,
      dueSoon: dueSoonBadge,
      overdue: overdue,
   },
   actionButtons: {
      todo: todoBtn,
      inProgress: inProgressBtn,
      completed: completedBtn,
   },
};
export default component;

// !
function emptyTask(): string {
   return `
                     <div id="empty-task" class="d-flex align-items-center justify-content-center flex-column fs-3 p-5 text-slate-400">
                        <i class="fa-regular fa-folder-open mb-3 opacity-50"></i>
                        <p class="mb-0 fs-12 fw-medium">No tasks yet</p>
                        <p class="mb-0 fs-12 fw-medium mt-1">Click + to add one</p>
                     </div>`;
}

function inProgressBtn(id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask): string {
   return `
      <button class="status-btn btn fs-12 rounded-4 d-flex align-items-center gap-2 bg-amber-100 text-amber-700" data-task-id="${id}" data-status="${key}"  data-status-from="${tasksType}">
         <i class="fa-solid fa-play"></i> <span>Start</span>
      </button>
   `;
}
function completedBtn(id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask): string {
   return `
      <button class="status-btn btn fs-12 rounded-4 d-flex align-items-center gap-2 bg-emerald-100 text-emerald-700" data-task-id="${id}" data-status="${key}"  data-status-from="${tasksType}">
         <i class="fa-solid fa-check pointer-events-none"></i> <span class="pointer-events-none">Complete</span>
      </button>
   `;
}
function todoBtn(id: number, key: keyof Interfaces.ITask, tasksType: keyof Interfaces.ITask): string {
   return `
      <button class="status-btn btn fs-12 rounded-4 d-flex align-items-center gap-2 bg-slate-100 text-slate-600" data-task-id="${id}" data-status="${key}"  data-status-from="${tasksType}">
         <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i> <span class="pointer-events-none">To Do</span>
      </button>
   `;
}

function mediumBadge(): string {
   return `
      <span class="bg-amber-50 text-amber-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-2 text-uppercase">
         <span class="w-7 h-7 rounded-circle bg-amber-500"></span>
         Medium
      </span>`;
}
function lowBadge(): string {
   return `
      <span class="bg-blue-50 text-blue-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-2 text-uppercase">
         <span class="w-7 h-7 rounded-circle bg-blue-500"></span>
         low
      </span>`;
}
function highPriorityBadge(): string {
   return `
      <span class="bg-red-50 text-red-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-2 text-uppercase">
         <span class="w-7 h-7 rounded-circle bg-red-500"></span>
         High Priority
      </span>`;
}
function doneBadge(): string {
   return `
      <span class="bg-emerald-100 text-emerald-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-2 text-uppercase">
         <i class="fa-solid fa-check"></i>
         Done
      </span>`;
}
function dueSoonBadge(): string {
   return ` <span class="bg-orange-100 text-orange-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-2 text-uppercase"> Due Soon </span>`;
}
function overdue(): string {
   return `
      <span class="bg-red-100 text-red-600 fs-10 fw-bold px-2 py-1 rounded-pill d-flex align-items-center gap-1">
         <i class="fa-solid fa-triangle-exclamation"></i>
         Overdue
      </span>
   `;
}
