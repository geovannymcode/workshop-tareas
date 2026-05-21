import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.model';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

  findAll(): Task[] {
    return this.tasks;
  }

  create(title: string): Task {
    if (!title || title.trim().length === 0) {
      throw new Error('El título es obligatorio');
    }

    const newTask: Task = {
      id: this.generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
    };

    this.tasks.push(newTask);
    return newTask;
  }

  toggleComplete(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    task.completed = !task.completed;
    return task;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 11);
  }
}
