export interface ITask {
   todo: IDataObj[];
   inProgress: IDataObj[];
   completed: IDataObj[];
}
export interface IDataObj {
   id: number;
   title: string;
   priority: 'low' | 'medium' | 'high';
   dueDate?: string | null;
   createDate: string;
   description?: string | null;
}
export type BtnModalType = 'add' | 'update';
