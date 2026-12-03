import { Controller, Post, Req, Get, Body } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { TasksService } from './tasks.service.js';
import { Request } from 'express';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto, @Req() req: { user: { userId: number } }) {
    return this.tasksService.create(dto, req.user.userId);
  }

  @Get('mine')
  findMine(@Req() req: { user: { userId: number } }) {
    return this.tasksService.findForUser(req.user.userId);
  }
}
