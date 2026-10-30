import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskDto, CreateTaskCommand, TaskStatus } from '../../../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class KanbanViewModel {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5047/api/tasks';

  // --- State (Signals) ---
  private readonly tasksSignal = signal<TaskDto[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  // --- Computed Signals (Abgeleiteter Zustand für das Board) ---
  readonly todoTasks = computed(() => 
    this.tasksSignal().filter(t => 
      t.status === TaskStatus.Todo
    )
  );
  readonly inProgressTasks = computed(() => 
    this.tasksSignal().filter(t => t.status === TaskStatus.InProgress)
  );
  readonly doneTasks = computed(() => 
    this.tasksSignal().filter(t => t.status === TaskStatus.Done)
  );

  // --- Actions ---
  loadTasksByBoard(boardId: string): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.http.get<TaskDto[]>(`${this.baseUrl}/board/${boardId}`).subscribe({
      next: (data) => {
        console.log('Empfangene Tasks vom Backend:', data);
        this.tasksSignal.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Fehler beim Laden der Tasks');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  createTask(command: CreateTaskCommand): void {
    this.http.post<TaskDto>(this.baseUrl, command).subscribe({
      next: (newTask) => {
        this.tasksSignal.update(tasks => [...tasks, newTask]);
        console.log("here with " + newTask.title);
      },
      error: (err) => {
        this.error.set('Fehler beim Erstellen des Tasks');
        console.error(err);
      }
    });
  }
}