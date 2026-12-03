import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { Task } from './task.entity.js';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  create(dto: CreateTaskDto, userId: number) {
    const task = {
      id: this.tasks.length + 1,
      title: dto.title,
      description: dto.description ?? '',
      ownerId: userId,
      createdAt: new Date(),
    };

    this.tasks.push(task);
    return task;
  }

  findForUser(userId: number) {
    return this.tasks.filter((task) => task.ownerId === userId);
  }

  findAll() {
    return this.tasks;
  }
}
