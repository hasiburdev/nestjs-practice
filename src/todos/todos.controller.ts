import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

const todos: string[] = [];

@Controller('todos')
export class TodosController {
  @Get()
  getTodos() {
    console.log('Print for getTodos');
    return todos;
  }

  @Get(':id')
  getTodoById() {
    return [];
  }

  @Post()
  createTodo() {}

  @Put()
  updateTodo() {}

  @Delete()
  deleteTodo() {}
}
