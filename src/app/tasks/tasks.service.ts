import { inject, Injectable, signal } from '@angular/core';
import { TaskStatus, type Task } from './task.model';
import { LoggingService } from '../logging.service';

// @Injectable({
//   providedIn: 'root',
// })
export class TasksService {
  private tasks = signal<Task[]>([]);
  allTask = this.tasks.asReadonly();
  private loggingService = inject(LoggingService);
  addNewTask(taskData: { title: string; description: string }) {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(),
      status: 'OPEN',
    };
    this.tasks.update((oldTasy) => [...oldTasy, newTask]);
    this.loggingService.log(taskData.title);
  }
  upateTask(taskId: string, newStatus: TaskStatus) {
    this.tasks.update((oldTasy) =>
      oldTasy.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );
    this.loggingService.log(newStatus);
  }
}
