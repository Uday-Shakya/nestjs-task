import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { User } from '../user/user.entity';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private tasksRepository: Repository<Task>,
    ) { }

    async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
        const task = this.tasksRepository.create({
            ...createTaskDto,
            user,
        });
        return this.tasksRepository.save(task);
    }

    async findAll(user: User): Promise<Task[]> {
        return this.tasksRepository.find({ where: { user: { id: user.id } } });
    }

    async findOne(id: string, user: User): Promise<Task> {
        const task = await this.tasksRepository.findOne({
            where: { id, user: { id: user.id } },
        });
        if (!task) {
            throw new NotFoundException(`Task with ID "${id}" not found`);
        }
        return task;
    }

    async delete(id: string, user: User): Promise<void> {
        const result = await this.tasksRepository.delete({ id, user: { id: user.id } });
        if (result.affected === 0) {
            throw new NotFoundException(`Task with ID "${id}" not found`);
        }
    }

    async updateStatus(id: string, isDone: boolean, user: User): Promise<Task> {
        const task = await this.findOne(id, user);
        task.isDone = isDone;
        return this.tasksRepository.save(task);
    }
}
