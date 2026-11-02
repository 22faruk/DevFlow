import { Component, OnInit, signal, computed, inject } from '@angular/core';
import {CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray} from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TaskDto, CreateTaskCommand, UpdateTaskCommand, TaskPriority, TaskStatus } from './task.model';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, FormsModule, CdkDropList, CdkDrag],
  templateUrl: './kanban.html',
  styleUrl: './kanban.scss'
})
export class KanbanComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5047/api/tasks';
  readonly boardId = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

  // State Management via Signals
  readonly tasks = signal<TaskDto[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  // Computed Signals für Spalten-Filter
  readonly todoTasks = computed(() => 
    this.tasks().filter(t => t.status === TaskStatus.Todo)
  );
  
  readonly inProgressTasks = computed(() => 
    this.tasks().filter(t => t.status === TaskStatus.InProgress)
  );
  
  readonly doneTasks = computed(() => 
    this.tasks().filter(t => t.status === TaskStatus.Done)
  );

  // Formular-State für Two-Way Binding [(ngModel)]
  newTaskTitle = '';
  newTaskDescription = '';
  newTaskPriority: TaskPriority = TaskPriority.Medium;

  readonly TaskPriority = TaskPriority;
  readonly TaskStatus = TaskStatus;

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading.set(true);
    this.http.get<TaskDto[]>(`${this.baseUrl}/board/${this.boardId}`).subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Fehler beim Laden der Tasks');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  drop(event: CdkDragDrop<TaskDto[]>) {
    this.tasks.update((currentTasks) => {
      const updatedTasks = [...currentTasks];
      moveItemInArray(updatedTasks, event.previousIndex, event.currentIndex);
      return updatedTasks;
    })
  }

  onCreateTask(): void {
    if (!this.newTaskTitle.trim()) return;

    const command: CreateTaskCommand = {
      title: this.newTaskTitle,
      description: this.newTaskDescription,
      priority: Number(this.newTaskPriority),
      boardId: this.boardId
    };

    this.http.post<TaskDto>(this.baseUrl, command).subscribe({
      next: (newTask) => {
        this.tasks.update(list => [...list, newTask]);
        
        // Formular zurücksetzen
        this.newTaskTitle = '';
        this.newTaskDescription = '';
        this.newTaskPriority = TaskPriority.Medium;
      },
      error: (err) => {
        this.error.set('Fehler beim Erstellen des Tasks');
        console.error(err);
      }
    });
  }

  /*onTaskDrop(): void {
    const command: UpdateTaskCommand = {

    }
  }*/
}