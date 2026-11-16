import { Component, OnInit, signal, computed, inject } from '@angular/core';
import {CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { TaskDto, CreateTaskCommand, UpdateTaskCommand, TaskPriority, TaskStatus } from './task.model';
import { TaskService } from './services/task-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BoardService } from './services/board-service';
import { BoardDto } from './board.model';
import { MatDialog } from '@angular/material/dialog';
import { CreateBoardDialog } from './create-board-dialog/create-board-dialog';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, FormsModule, CdkDropList, CdkDrag, MatFormFieldModule, MatSelectModule, MatSidenavModule, MatButtonModule, MatIconModule],
  templateUrl: './kanban.html',
  styleUrl: './kanban.scss'
})
export class KanbanComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly taskService = inject(TaskService);
  private readonly boardService = inject(BoardService);
  private readonly baseUrl = 'http://localhost:5047/api/tasks';
  private readonly dialog = inject(MatDialog)

  // State Management via Signals
  readonly selectedBoardId = signal<string | null>(null);
  readonly boards = signal<BoardDto[]>([]);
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

  readonly inReviewTasks = computed(() => 
    this.tasks().filter(t => t.status === TaskStatus.InReview)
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
    this.loadBoards();
  }

  openDialog(): void {
    this.dialog.open(CreateBoardDialog);
  }

  loadTasks(): void {
    const boardId = this.selectedBoardId();
    if (!boardId) return;

    this.isLoading.set(true);
    this.taskService.getTasksByBoardId(boardId).subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.isLoading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set('Fehler beim Laden der Tasks');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  loadBoards(): void {
    this.boardService.getBoards().subscribe({
      next: (data) => {
        this.boards.set(data);
        // Erstes Board vorwählen, falls noch keins gewählt ist
        if (data.length && !this.selectedBoardId()) this.onBoardChange(data[0].id);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set('Fehler beim Laden der Boards');
        console.error(err);
      }
    });
  }

  drop(event: CdkDragDrop<TaskDto[]>) {
    if(event.previousContainer == event.container)
    {
      this.tasks.update((currentTasks) => {
        const updated = [...currentTasks];
        moveItemInArray(updated, event.previousIndex, event.currentIndex);
        return updated;
      })
    }

    const movedTask = event.previousContainer.data[event.previousIndex];
    const newStatus = this.getStatusFromContainerId(event.container.id);
    console.log(newStatus)

    this.tasks.update((currentTasks) => 
      currentTasks.map((task) => 
        task.id === movedTask.id ? {...task, status: newStatus}: task
     )
    );

    const command: UpdateTaskCommand = {
      id: event.item.data.id,
      newStatus: newStatus
    }

    this.taskService.changeStatus(command).subscribe({
      next: () => {
        console.log('Status changed in PostgreSQL')
        this.loadTasks();
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error while changing status: ', err)
      }
    });
    
  }

  private getStatusFromContainerId(id: string): TaskStatus {
    switch(id) {
      case 'progress-list': return TaskStatus.InProgress;
      case 'done-list': return TaskStatus.Done;
      case 'review-list': return TaskStatus.InReview;
      default: return TaskStatus.Todo;
    }
  }

  onCreateTask(): void {
    const boardId = this.selectedBoardId();
    if (!this.newTaskTitle.trim() || !boardId) return;

    const command: CreateTaskCommand = {
      title: this.newTaskTitle,
      description: this.newTaskDescription,
      priority: Number(this.newTaskPriority),
      boardId
    };

    this.taskService.createTask(command).subscribe({
      next: (newTask) => {
        this.tasks.update(list => [...list, newTask]);
        
        // Formular zurücksetzen
        this.newTaskTitle = '';
        this.newTaskDescription = '';
        this.newTaskPriority = TaskPriority.Medium;
      },
      error: (err: HttpErrorResponse) => {
        this.error.set('Fehler beim Erstellen des Tasks');
        console.error(err);
      }
    });
  }

  onBoardChange(boardId: string): void {
    this.selectedBoardId.set(boardId);
    this.loadTasks();
  }
}