import {   Body,
  Controller,
  Get,
  Patch,
  Param,
  Post,
  HttpCode,
  HttpStatus } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { Task } from './task.model';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: { title: string }): Task {
    return this.tasksService.create(body.title);
  }

  @Patch(':id/toggle')
  toggleComplete(@Param('id') id: string): Task {
    return this.tasksService.toggleComplete(id);
  }
}
