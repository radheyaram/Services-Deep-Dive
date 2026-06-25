import { InjectionToken, Provider } from '@angular/core';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
export const SELECT_OPTION_TOKEN = new InjectionToken<selectInterface[]>(
  'token',
);
interface selectInterface {
  value: 'open' | 'in-progress' | 'done';
  text: string;
  taskStatus: TaskStatus;
}
export const SelectOption: selectInterface[] = [
  {
    value: 'open',
    text: 'Open',
    taskStatus: 'OPEN',
  },
  {
    value: 'in-progress',
    text: 'In-Progress',
    taskStatus: 'IN_PROGRESS',
  },
  {
    value: 'done',
    text: 'Completed',
    taskStatus: 'DONE',
  },
];
