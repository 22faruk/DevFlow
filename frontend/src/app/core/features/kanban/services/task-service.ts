import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { CreateTaskCommand, TaskDto, UpdateTaskCommand } from '../task.model';


@Service()
export class TaskService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'http://localhost:5047/api/tasks';
    readonly boardId = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

    changeStatus(command: UpdateTaskCommand) {
        return this.http.post<TaskDto>(`${this.baseUrl}/status`, command);
    }

    getTasksByBoardId() {
        return this.http.get<TaskDto[]>(`${this.baseUrl}/board/${this.boardId}`)
    }

    createTask(command: CreateTaskCommand) {
        return this.http.post<TaskDto>(this.baseUrl, command);
    }
}
