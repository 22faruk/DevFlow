import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { CreateTaskCommand, TaskDto, UpdateTaskCommand } from '../task.model';


@Service()
export class TaskService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'http://localhost:5047/api/tasks';

    changeStatus(command: UpdateTaskCommand) {
        return this.http.post<TaskDto>(`${this.baseUrl}/status`, command);
    }

    getTasksByBoardId(boardId: string) {
        return this.http.get<TaskDto[]>(`${this.baseUrl}/board/${boardId}`)
    }

    createTask(command: CreateTaskCommand) {
        return this.http.post<TaskDto>(this.baseUrl, command);
    }
}
