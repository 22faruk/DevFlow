import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KanbanViewModel } from './core/features/kanban/services/kanban.viewmodel';
import { TaskPriority, CreateTaskCommand } from './core/models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  // ViewModel per Dependency Injection injizieren
  readonly vm = inject(KanbanViewModel);

  // Test-BoardId aus dem Backend-Seeding
  readonly boardId = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

  // State für das Task-Erstellungsformular
  newTaskTitle = '';
  newTaskDescription = '';
  newTaskPriority = TaskPriority.Medium;

  // Enum fürs Template bereitstellen
  readonly TaskPriority = TaskPriority;

  ngOnInit(): void {
    // Tasks aus der PostgreSQL-Datenbank laden
    this.vm.loadTasksByBoard(this.boardId);
  }

  onCreateTask(): void {
    if (!this.newTaskTitle.trim()) return;

    const command: CreateTaskCommand = {
      title: this.newTaskTitle,
      description: this.newTaskDescription,
      priority: Number(this.newTaskPriority),
      boardId: this.boardId
    };

    this.vm.createTask(command);

    // Formular zurücksetzen
    this.newTaskTitle = '';
    this.newTaskDescription = '';
    this.newTaskPriority = TaskPriority.Medium;
  }
}