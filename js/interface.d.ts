export interface ITask {
    toDo: [IDataObj];
    inProgress: [IDataObj];
    completed: [IDataObj];
}
export interface IDataObj {
    id: number;
    title: string;
    priority: EPriority;
    dueDate: string;
    createDate: string;
}
declare enum EPriority {
    low = 0,
    medium = 1,
    hight = 2
}
export {};
//# sourceMappingURL=interface.d.ts.map