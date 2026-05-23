import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';

import { AuthService } from '../../auth/services/auth.service';
import { TaskService } from '../services/task.service';
import { Task, TaskStatus } from '../models/task.model';
import { TaskCardComponent } from '../components/task-card/task-card.component';
import { PriorityFilterComponent } from '../components/priority-filter/priority-filter.component';
import { TaskFormComponent } from '../components/task-form/task-form.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatInputModule,
    TaskCardComponent,
    PriorityFilterComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  taskService = inject(TaskService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  private priorityFilter = signal<string>('all');
  private searchQuery = signal<string>('');

  columns = [
    { id: 'todo', label: 'לעשות', color: 'var(--priority-low)' },
    { id: 'in-progress', label: 'בתהליך', color: 'var(--priority-medium)' },
    { id: 'done', label: 'הושלם', color: 'var(--priority-high)' }
  ];

  filteredTasks = computed(() => {
    let tasks = this.taskService.tasks();
    const filter = this.priorityFilter();
    const query = this.searchQuery().toLowerCase();

    if (filter !== 'all') {
      tasks = tasks.filter(t => t.priority === filter);
    }

    if (query) {
      tasks = tasks.filter(t => t.title.toLowerCase().includes(query));
    }

    return tasks;
  });

  getTasksByStatus(status: string) {
    return this.filteredTasks().filter(t => t.status === status);
  }

  ngOnInit() {
    this.taskService.fetchTasks();
  }

  onFilterChange(priority: string) {
    this.priorityFilter.set(priority);
  }

  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.searchQuery.set(query);
  }

  onStatusChange(id: number, status: TaskStatus) {
    this.taskService.updateTaskStatus(id, status).subscribe({
      error: () => this.snackBar.open('עדכון הסטטוס נכשל', 'סגור', { duration: 3000 })
    });
  }

  onDeleteTask(id: number) {
    if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
      this.taskService.deleteTask(id).subscribe({
        error: () => this.snackBar.open('מחיקת המשימה נכשלה', 'סגור', { duration: 3000 })
      });
    }
  }

  onLogout() {
    this.authService.logout();
  }

  getUserInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  openAddTaskDialog() {
    const dialogRef = this.dialog.open(TaskFormComponent, {
      width: '500px',
      panelClass: 'custom-dialog'
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        const { title, priority, description, status } = result;
        if (title && priority) {
          this.taskService.addTask(title, priority, description, status).subscribe({
            next: () => this.snackBar.open('המשימה נוספה בהצלחה', 'סגור', { duration: 3000 }),
            error: () => this.snackBar.open('הוספת המשימה נכשלה', 'סגור', { duration: 3000 })
          });
        }
      }
    });
  }
}
