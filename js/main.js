let helpVar;
helpVar = [];
// !import
import component from './component.js';
// !select elements
// modal
const addTaskModal = document.querySelector('#add-task');
const taskTitle = document.querySelector('#task-title');
const titleError = document.querySelector('#title-error');
const priority = document.querySelector('#priority');
const dueDate = document.querySelector('#dueDate');
const dateError = document.querySelector('#date-error');
const description = document.querySelector('#description');
const addTask = document.querySelector('#add-new-task');
const toDoTasks = document.querySelector('#to-do-tasks');
const toDoCount = document.querySelector('#to-do-count');
const inProgressTasks = document.querySelector('#in-progress-tasks');
const inProgressCount = document.querySelector('#in-progress-count');
const completedCount = document.querySelector('#completed-count');
const completedTasks = document.querySelector('#completed-tasks');
const myModalEl = document.querySelector('#exampleModal');
// ! data
const allData = JSON.parse(localStorage.getItem('kanban') || 'null') || {
    todo: [],
    inProgress: [],
    completed: [],
};
display();
// !events
addTaskModal.addEventListener('click', () => {
    addTask.innerHTML = `<i class="fa-solid fa-plus "></i> Add Task`;
    let btnType = 'add';
    addTask.setAttribute('data-action-type', btnType);
});
addTask.addEventListener('click', () => {
    var _a;
    let btnType = 'add';
    const data = getData();
    if (!data)
        return;
    if (addTask.getAttribute('data-action-type') === btnType) {
        saveNewTask(data);
        showToast('Task added successfully!');
    }
    else {
        data.id = helpVar[0].id;
        data.createDate = helpVar[0].createDate;
        allData[helpVar[1]][helpVar[2]] = data;
        helpVar = [];
        updateData();
        showToast('Task updated successfully!');
    }
    const modal = bootstrap.Modal.getInstance(myModalEl);
    (_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.blur();
    modal.hide();
    clearModal();
    display();
});
myModalEl.addEventListener('hidden.bs.modal', () => {
    clearModal();
    helpVar = [];
});
taskTitle.addEventListener('input', () => {
    taskTitle.classList.remove('border-red-600');
    titleError === null || titleError === void 0 ? void 0 : titleError.classList.add('d-none');
});
dueDate.addEventListener('input', () => {
    dueDate.classList.remove('border-red-600');
    dateError === null || dateError === void 0 ? void 0 : dateError.classList.add('d-none');
});
// ! get data from input
function getData() {
    const regex = /^[A-Za-z0-9\u0600-\u06FF ]+$/;
    if (taskTitle.value.length < 3 || !regex.test(taskTitle.value)) {
        taskTitle.classList.add('border-red-600');
        titleError === null || titleError === void 0 ? void 0 : titleError.classList.remove('d-none');
        return null;
    }
    if (dueDate.value) {
        if (!checkDate(dueDate.value))
            return null;
    }
    const data = {
        id: Date.now(),
        title: taskTitle.value.trim(),
        dueDate: dueDate.value || null,
        priority: priority.value,
        description: (description === null || description === void 0 ? void 0 : description.value.trim()) || null,
        createDate: new Date().toISOString(),
    };
    return data;
}
// !display
function display() {
    const task = (obj, key) => `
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
                           ${obj.description
        ? `<!-- Description -->
                           <p class="fs-14 fw-medium text-slate-500 mb-4">${obj.description}</p>`
        : ''}

                           <!-- Tags Row -->
                           <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
                              <!-- Priority Badge -->
                              ${obj.priority === 'low' ? component.priorityBadge.low() : obj.priority === 'medium' ? component.priorityBadge.medium() : obj.priority === 'high' ? component.priorityBadge.highPriority() : ''}
                              ${getTaskBadge(obj.dueDate, key).join('')}
                           </div>

                           <!-- Meta Info -->
                           <div class="d-flex align-items-center gap-3 fs-12 text-slate-400 pb-3 mb-3 border-bottom border-slate-100">
                              ${obj.dueDate
        ? `<div class="d-flex align-items-center gap-2 ${isDueDateToday(obj.dueDate) ? 'text-red-500' : ''}">
                                          <i class="fa-regular fa-calendar"></i>
                                          <span>${formatDateShort(obj.dueDate)}</span>
                                       </div>`
        : ''}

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
    let key;
    document.querySelectorAll(`[data-status="${(key = 'inProgress')}"]`).forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            btnAction(target === null || target === void 0 ? void 0 : target.getAttribute('data-task-id'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status'));
        });
    });
    document.querySelectorAll(`[data-status="${(key = 'completed')}"]`).forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            btnAction(target === null || target === void 0 ? void 0 : target.getAttribute('data-task-id'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status'));
        });
    });
    document.querySelectorAll(`[data-status="${(key = 'todo')}"]`).forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            btnAction(target === null || target === void 0 ? void 0 : target.getAttribute('data-task-id'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status'));
        });
    });
    document.querySelectorAll('[data-edit-id]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            var _a, _b, _c, _d;
            const target = e.currentTarget;
            addTask.innerHTML = `<i class="fa-solid fa-save"></i> Save Changes`;
            let btnType = 'update';
            addTask.setAttribute('data-action-type', btnType);
            helpVar[1] = target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from');
            helpVar[0] = allData[target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from')].find((task, index) => {
                helpVar[2] = index;
                return task.id === +(target === null || target === void 0 ? void 0 : target.getAttribute('data-edit-id'));
            });
            if (!helpVar[0])
                return;
            taskTitle.value = (_a = helpVar[0]) === null || _a === void 0 ? void 0 : _a.title;
            dueDate.value = ((_b = helpVar[0]) === null || _b === void 0 ? void 0 : _b.dueDate) ? helpVar[0].dueDate : '';
            priority.value = ((_c = helpVar[0]) === null || _c === void 0 ? void 0 : _c.priority) ? helpVar[0].priority : '';
            description.value = ((_d = helpVar[0]) === null || _d === void 0 ? void 0 : _d.description) ? helpVar[0].description : '';
            const myModal = new bootstrap.Modal('#exampleModal', {
                keyboard: false,
            });
            myModal.show();
        });
    });
    document.querySelectorAll('[data-delete-id]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            deleteTask(target === null || target === void 0 ? void 0 : target.getAttribute('data-delete-id'), target === null || target === void 0 ? void 0 : target.getAttribute('data-status-from'));
        });
    });
}
// ! help methods
function checkDate(date) {
    const today = new Date();
    if (+today.toISOString().slice(0, today.toISOString().indexOf('T')).replace(/-/g, '') > +date.replace(/-/g, '')) {
        dueDate.classList.add('border-red-600');
        dateError === null || dateError === void 0 ? void 0 : dateError.classList.remove('d-none');
        return false;
    }
    else
        return true;
}
function updateData() {
    localStorage.setItem('kanban', JSON.stringify(allData));
}
function saveNewTask(data) {
    if (!data)
        return;
    allData.todo.push(data);
    updateData();
}
function getTaskBadge(dueDate, key) {
    let arr = [];
    if (key === 'completed') {
        arr.push(component.priorityBadge.done());
    }
    if (!dueDate)
        return arr;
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
function timeAgo(createDate) {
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
    if (diffSec < 60)
        return 'Just now';
    if (diffMin < 60)
        return `${diffMin}m ago`;
    if (diffHour < 24)
        return `${diffHour}h ago`;
    if (diffDay < 7)
        return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    if (diffWeek < 4)
        return `${diffWeek} week${diffWeek > 1 ? 's' : ''} ago`; // شهور
    return `${diffYear} year${diffYear > 1 ? 's' : ''} ago`;
}
function isDueDateToday(dueDate) {
    if (!dueDate)
        return false;
    const today = +new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const due = +dueDate.replace(/-/g, '');
    if (due === today)
        return true;
    else
        return false;
}
function formatDateShort(dateStr) {
    const date = new Date(dateStr);
    const options = {
        month: 'short',
        day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
}
function numberOfTasks(num) {
    return num + ` task${num === 1 ? '' : 's'}`;
}
function clearModal() {
    taskTitle.value = '';
    priority.value = 'medium';
    dueDate.value = '';
    description.value = '';
}
function btnAction(id, tasksType, targetTask) {
    let task = allData[tasksType].find((task) => {
        return task.id === +id;
    });
    if (!task)
        return;
    deleteTask(id, tasksType);
    allData[targetTask].push(task);
    updateData();
    display();
}
function deleteTask(id, tasksType) {
    allData[tasksType] = allData[tasksType].filter((item) => {
        return item.id !== +id;
    });
    updateData();
    display();
}
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
//# sourceMappingURL=main.js.map