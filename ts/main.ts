declare const bootstrap: any;
let helpVar: Partial<[Interfaces.IDataObj | undefined, keyof Interfaces.ITask, number]>;
helpVar = [];

// !import
import component from './component.js';
import * as Interfaces from './interface.js';

// !select elements
// modal
const addTaskModal = document.querySelector('#add-task') as HTMLButtonElement;
const taskTitle = document.querySelector('#task-title') as HTMLInputElement;
const titleError = document.querySelector('#title-error') as HTMLElement;
const priority = document.querySelector('#priority') as HTMLSelectElement;
const dueDate = document.querySelector('#dueDate') as HTMLInputElement;
const dateError = document.querySelector('#date-error') as HTMLElement;
const description = document.querySelector('#description') as HTMLTextAreaElement;
const addTask = document.querySelector('#add-new-task') as HTMLButtonElement;
const toDoTasks = document.querySelector('#to-do-tasks') as HTMLElement;
const toDoCount = document.querySelector('#to-do-count') as HTMLElement;
const inProgressTasks = document.querySelector('#in-progress-tasks') as HTMLElement;
const inProgressCount = document.querySelector('#in-progress-count') as HTMLElement;
const completedCount = document.querySelector('#completed-count') as HTMLElement;
const completedTasks = document.querySelector('#completed-tasks') as HTMLElement;
const myModalEl = document.querySelector('#exampleModal') as HTMLElement;

// ! data
const allData: Interfaces.ITask = JSON.parse(localStorage.getItem('kanban') || 'null') || {
   todo: [],
   inProgress: [],
   completed: [],
};
display();

// !events
addTaskModal.addEventListener('click', () => {
   addTask.innerHTML = `<i class="fa-solid fa-plus "></i> Add Task`;
   let btnType: Interfaces.BtnModalType = 'add';
   addTask.setAttribute('data-action-type', btnType);
});

addTask.addEventListener('click', (): void => {
   let btnType: Interfaces.BtnModalType = 'add';
   const data = getData();
   if (!data) return;

   if (addTask.getAttribute('data-action-type') === btnType) {
      saveNewTask(data);
      showToast('Task added successfully!');
   } else {
      data.id = helpVar[0]!.id;
      data.createDate = helpVar[0]!.createDate;
      allData[helpVar[1]!][helpVar[2]!] = data;
      helpVar = [];
      updateData();
      showToast('Task updated successfully!');
   }

   const modal = bootstrap.Modal.getInstance(myModalEl);
   (document.activeElement as HTMLElement)?.blur();
   modal.hide();
   clearModal();

   display();
});
myModalEl.addEventListener('hidden.bs.modal', () => {
   clearModal();
   helpVar = [];
});

taskTitle.addEventListener('input', (): void => {
   taskTitle.classList.remove('border-red-600');
   titleError?.classList.add('d-none');
});
dueDate.addEventListener('input', (): void => {
   dueDate.classList.remove('border-red-600');
   dateError?.classList.add('d-none');
});

// ! get data from input
function getData(): Interfaces.IDataObj | null {
   const regex = /^[A-Za-z0-9\u0600-\u06FF ]+$/;
   if (taskTitle.value.length < 3 || !regex.test(taskTitle.value)) {
      taskTitle.classList.add('border-red-600');
      titleError?.classList.remove('d-none');
      return null;
   }

   if (dueDate.value) {
      if (!checkDate(dueDate.value)) return null;
   }

   const data: Interfaces.IDataObj = {
      id: Date.now(),
      title: taskTitle.value.trim(),
      dueDate: dueDate.value || null,
      priority: priority.value as 'low' | 'medium' | 'high',
      description: description?.value.trim() || null,
      createDate: new Date().toISOString(),
   };
   return data;
}

// !display

function display(): void {
   const task = (obj: Interfaces.IDataObj, key: keyof Interfaces.ITask) => `
                        <div class="task-card bg-white p-4 rounded-3 border border-1 shadow" data-task-id="">
                           <!-- Top Bar -->
                           <div class="d-flex align-items-center justify-content-between mb-3">
                              <div class="d-flex align-items-center gap-2">
                                 <span class="w-7 h-7 rounded-circle bg-slate-300"></span>
                                 <span class="fs-12 text-slate-400">#${String(obj.id).slice(-4)}</span>
                              </div>

                              <div class="top-bar-btns d-flex align-items-center gap-1 opacity-0">
                                 <button class="edit-btn btn fs-12 text-slate-400 p-1 rounded-3 d-flex align-items-center justify-content-center" data-edit-id="${obj.id}" data-status-from="${key}" title="Edit task">
                                    <i class="fa-solid fa-pen"></i>
                                 </button>
                                 <button class="delete-btn btn fs-12 text-slate-400 p-1 rounded-3 d-flex align-items-center justify-content-center" data-delete-id="${obj.id}" data-status-from="${key}" title="Delete task">
                                    <i class="fa-solid fa-trash-can"></i>
                                 </button>
                              </div>
                           </div>

                           <!-- Title -->
                           <h3 class="fs-6 fw-medium text-slate-800 mb-2 ${key === 'completed' ? 'completed' : ''}">${obj.title}</h3>
                           ${
                              obj.description
                                 ? `<!-- Description -->
                           <p class="fs-14 fw-medium text-slate-500 mb-4">${obj.description}</p>`
                                 : ''
                           }

                           <!-- Tags Row -->
                           <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
                              <!-- Priority Badge -->
                              ${obj.priority === 'low' ? component.priorityBadge.low() : obj.priority === 'medium' ? component.priorityBadge.medium() : obj.priority === 'high' ? component.priorityBadge.highPriority() : ''}
                              ${getTaskBadge(obj.dueDate, key).join('')}
                           </div>

                           <!-- Meta Info -->
                           <div class="d-flex align-items-center gap-3 fs-12 text-slate-400 pb-3 mb-3 border-bottom border-slate-100">
                              ${
                                 obj.dueDate
                                    ? `<div class="d-flex align-items-center gap-2 ${isDueDateToday(obj.dueDate) ? 'text-red-500' : ''}">
                                          <i class="fa-regular fa-calendar"></i>
                                          <span>${formatDateShort(obj.dueDate)}</span>
                                       </div>`
                                    : ''
                              }

                              <div class="d-flex align-items-center gap-2" title="Created 2/1/2026, 2:27:48 PM">
                                 <i class="fa-regular fa-clock"></i>
                                 <span>${timeAgo(obj.createDate)}</span>
                              </div>
                           </div>

                           <!-- Action Buttons -->
                           <div class="d-flex flex-wrap gap-2">
                           ${key === 'todo' ? `${component.actionButtons.inProgress(obj.id, 'inProgress', key)}${component.actionButtons.completed(obj.id, 'completed', key)}` : key === 'inProgress' ? `${component.actionButtons.todo(obj.id, 'todo', key)}${component.actionButtons.completed(obj.id, 'completed', key)}` : `${component.actionButtons.todo(obj.id, 'todo', key)}${component.actionButtons.inProgress(obj.id, 'inProgress', key)}`}
                           </div>
                        </div>
`;
   // / todo
   toDoTasks.innerHTML = allData.todo.length
      ? allData.todo.reduce((pre, current) => {
           return pre + task(current, 'todo');
        }, '')
      : component.emptyTask();
   toDoCount.innerHTML = numberOfTasks(allData.todo.length);

   // / inProgress
   inProgressTasks.innerHTML = allData.inProgress.length
      ? allData.inProgress.reduce((pre, current) => {
           return pre + task(current, 'inProgress');
        }, '')
      : component.emptyTask();
   inProgressCount.innerHTML = numberOfTasks(allData.inProgress.length);

   // / completed
   completedTasks.innerHTML = allData.completed.length
      ? allData.completed.reduce((pre, current) => {
           return pre + task(current, 'completed');
        }, '')
      : component.emptyTask();

   completedCount.innerHTML = numberOfTasks(allData.completed.length);

   // !events
   let key: keyof Interfaces.ITask;
   document.querySelectorAll(`[data-status="${(key = 'inProgress')}"]`).forEach((btn) => {
      (btn as HTMLButtonElement).addEventListener('click', (e: PointerEvent) => {
         const target = e.currentTarget as HTMLButtonElement;
         btnAction(target?.getAttribute('data-task-id')!, target?.getAttribute('data-status-from')!, target?.getAttribute('data-status')!);
      });
   });
   document.querySelectorAll(`[data-status="${(key = 'completed')}"]`).forEach((btn) => {
      (btn as HTMLButtonElement).addEventListener('click', (e: PointerEvent) => {
         const target = e.currentTarget as HTMLButtonElement;
         btnAction(target?.getAttribute('data-task-id')!, target?.getAttribute('data-status-from')!, target?.getAttribute('data-status')!);
      });
   });
   document.querySelectorAll(`[data-status="${(key = 'todo')}"]`).forEach((btn) => {
      (btn as HTMLButtonElement).addEventListener('click', (e: PointerEvent) => {
         const target = e.currentTarget as HTMLButtonElement;
         btnAction(target?.getAttribute('data-task-id')!, target?.getAttribute('data-status-from')!, target?.getAttribute('data-status')!);
      });
   });

   document.querySelectorAll('[data-edit-id]').forEach((btn) => {
      (btn as HTMLButtonElement).addEventListener('click', (e: PointerEvent) => {
         const target = e.currentTarget as HTMLButtonElement;

         addTask.innerHTML = `<i class="fa-solid fa-save"></i> Save Changes`;
         let btnType: Interfaces.BtnModalType = 'update';
         addTask.setAttribute('data-action-type', btnType);

         helpVar[1] = target?.getAttribute('data-status-from') as keyof Interfaces.ITask;
         helpVar[0] = allData[target?.getAttribute('data-status-from') as keyof Interfaces.ITask].find((task, index) => {
            helpVar[2] = index;
            return task.id === +target?.getAttribute('data-edit-id')!;
         });
         if (!helpVar[0]) return;

         taskTitle.value = helpVar[0]?.title!;
         dueDate.value = helpVar[0]?.dueDate ? helpVar[0].dueDate : '';
         priority.value = helpVar[0]?.priority ? helpVar[0].priority : '';
         description.value = helpVar[0]?.description ? helpVar[0].description : '';

         const myModal = new bootstrap.Modal('#exampleModal', {
            keyboard: false,
         });
         myModal.show();
      });
   });
   document.querySelectorAll('[data-delete-id]').forEach((btn) => {
      (btn as HTMLButtonElement).addEventListener('click', (e: PointerEvent) => {
         const target = e.currentTarget as HTMLButtonElement;
         deleteTask(target?.getAttribute('data-delete-id')!, target?.getAttribute('data-status-from')!);
      });
   });
}

// ! help methods
function checkDate(date: string): boolean {
   const today = new Date();
   if (+today.toISOString().slice(0, today.toISOString().indexOf('T')).replace(/-/g, '') > +date.replace(/-/g, '')) {
      dueDate.classList.add('border-red-600');
      dateError?.classList.remove('d-none');
      return false;
   } else return true;
}
function updateData(): void {
   localStorage.setItem('kanban', JSON.stringify(allData));
}
function saveNewTask(data: Interfaces.IDataObj | null): void {
   if (!data) return;
   allData.todo.push(data);
   updateData();
}
function getTaskBadge(dueDate: string | null | undefined, key: keyof Interfaces.ITask): string[] {
   let arr: string[] = [];
   if (key === 'completed') {
      arr.push(component.priorityBadge.done());
   }

   if (!dueDate) return arr;
   const today = +new Date().toISOString().slice(0, 10).replace(/-/g, '');
   const due = +dueDate.replace(/-/g, '');

   if (due < today) {
      arr.push(component.priorityBadge.overdue());
   }

   if (due === today && key !== 'completed') {
      arr.push(component.priorityBadge.dueSoon());
   }
   return arr;
   // ${obj.dueDate ? ((checkDate(obj.dueDate) ? component.priorityBadge.overdue() : key === 'completed' ? component.priorityBadge.done() : +new Date().toISOString().slice(0, new Date().toISOString().indexOf('T')).replace(/-/g, '') === +obj.dueDate.replace(/-/g, '')) ? component.priorityBadge.dueSoon() : '') : key === 'completed' ? component.priorityBadge.done() : ''}
}
function timeAgo(createDate: string | Date): string {
   const now = new Date();
   const past = typeof createDate === 'string' ? new Date(createDate) : createDate;

   const diffMs = now.getTime() - past.getTime();
   const diffSec = Math.floor(diffMs / 1000);
   const diffMin = Math.floor(diffSec / 60);
   const diffHour = Math.floor(diffMin / 60);
   const diffDay = Math.floor(diffHour / 24);
   const diffWeek = Math.floor(diffDay / 7);
   const diffMonth = Math.floor(diffDay / 30);
   const diffYear = Math.floor(diffDay / 365);

   if (diffSec < 60) return 'Just now';
   if (diffMin < 60) return `${diffMin}m ago`;
   if (diffHour < 24) return `${diffHour}h ago`;
   if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
   if (diffWeek < 4) return `${diffWeek} week${diffWeek > 1 ? 's' : ''} ago`; // شهور
   return `${diffYear} year${diffYear > 1 ? 's' : ''} ago`;
}
function isDueDateToday(dueDate: string | null | undefined): boolean {
   if (!dueDate) return false;
   const today = +new Date().toISOString().slice(0, 10).replace(/-/g, '');
   const due = +dueDate.replace(/-/g, '');
   if (due === today) return true;
   else return false;
}
function formatDateShort(dateStr: string | Date): string {
   const date = new Date(dateStr);
   const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
   };
   return date.toLocaleDateString('en-US', options);
}
function numberOfTasks(num: number): string {
   return num + ` task${num === 1 ? '' : 's'}`;
}
function clearModal(): void {
   taskTitle.value = '';
   priority.value = 'medium';
   dueDate.value = '';
   description.value = '';
}
function btnAction(id: string, tasksType: string, targetTask: string): void {
   let task: Interfaces.IDataObj | undefined = allData[tasksType as keyof Interfaces.ITask].find((task) => {
      return task.id === +id;
   });
   if (!task) return;
   deleteTask(id, tasksType);
   allData[targetTask as keyof Interfaces.ITask].push(task);
   updateData();
   display();
}
function deleteTask(id: string, tasksType: string): void {
   allData[tasksType as keyof Interfaces.ITask] = allData[tasksType as keyof Interfaces.ITask].filter((item: Interfaces.IDataObj) => {
      return item.id !== +id;
   });
   updateData();
   display();
}
function showToast(message: string) {
   const toast = document.getElementById('toast') as HTMLElement;
   toast.textContent = message;
   toast.classList.add('show');

   setTimeout(() => {
      toast.classList.remove('show');
   }, 3000);
}
