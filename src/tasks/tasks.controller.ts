import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService) { }

    @Get()
    getAllTasks(@Request() req) {
        return this.tasksService.findAll(req.user);
    }

    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto, @Request() req) {
        return this.tasksService.create(createTaskDto, req.user);
    }

    @Get('/:id')
    getTaskById(@Param('id') id: string, @Request() req) {
        return this.tasksService.findOne(id, req.user);
    }

    @Delete('/:id')
    deleteTask(@Param('id') id: string, @Request() req) {
        return this.tasksService.delete(id, req.user);
    }

    @Patch('/:id/status')
    updateTaskStatus(
        @Param('id') id: string,
        @Body('isDone') isDone: boolean,
        @Request() req,
    ) {
        return this.tasksService.updateStatus(id, isDone, req.user);
    }
}
