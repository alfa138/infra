import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss'
})
export class TaskCardComponent {
  task = input.required<Task>();
  statusChange = output<TaskStatus>();
  delete = output<number>();

  getPriorityText(priority: string): string {
    switch (priority) {
      case 'high': return 'גבוהה';
      case 'medium': return 'בינונית';
      case 'low': return 'נמוכה';
      default: return priority;
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high': return 'var(--priority-high)';
      case 'medium': return 'var(--priority-medium)';
      case 'low': return 'var(--priority-low)';
      default: return 'var(--border-color)';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'todo': return 'לעשות';
      case 'in-progress': return 'בתהליך';
      case 'done': return 'הושלם';
      default: return status;
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'todo': return 'var(--priority-low)';
      case 'in-progress': return 'var(--priority-medium)';
      case 'done': return 'var(--priority-high)';
      default: return 'var(--border-color)';
    }
  }
}
