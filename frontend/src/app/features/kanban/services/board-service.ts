import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { BoardDto } from '../board.model';


@Service()
export class BoardService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'http://localhost:5047/api/boards';

    getBoards() {
        return this.http.get<BoardDto[]>(`${this.baseUrl}`);
    }

    // getTasksByBoardId() {
    //     return this.http.get<TaskDto[]>(`${this.baseUrl}/board/${this.boardId}`)
    // }

    // createTask(command: CreateTaskCommand) {
    //     return this.http.post<TaskDto>(this.baseUrl, command);
    // }
}
