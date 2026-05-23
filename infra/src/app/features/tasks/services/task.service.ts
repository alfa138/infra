import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task, TaskStatus } from '../models/task.model';
import { environment } from '../../../core/environment';
import { AuthService } from '../../auth/services/auth.service';
import { finalize, tap, of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private _tasks = signal<Task[]>([]);
  tasks = this._tasks.asReadonly();

  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  fetchTasks() {
    const user = this.authService.currentUser();
    if (!user) return;

    this.loading.set(true);
    this.error.set(null);

    this.http.get<Task[]>(`${environment.apiUrl}/tasks?userId=${user.id}`).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (tasks) => this._tasks.set(tasks),
      error: (err) => this.error.set('נכשלה טעינת המשימות')
    });
  }

  addTask(title: string, priority: 'low' | 'medium' | 'high', description?: string, status: TaskStatus = 'todo'): Observable<Task | null> {
    const user = this.authService.currentUser();
    if (!user) return of(null);

    const newTask: Omit<Task, 'id'> = {
      title,
      description,
      priority,
      status,
      userId: user.id
    };

    return this.http.post<Task>(`${environment.apiUrl}/tasks`, newTask).pipe(
      tap(task => this._tasks.update(tasks => [...tasks, task]))
    );
  }

  updateTaskStatus(id: number, status: TaskStatus) {
    return this.http.patch<Task>(`${environment.apiUrl}/tasks/${id}`, { status }).pipe(
      tap(updatedTask => {
        this._tasks.update(tasks => tasks.map(t => t.id === id ? updatedTask : t));
      })
    );
  }

  deleteTask(id: number) {
    return this.http.delete(`${environment.apiUrl}/tasks/${id}`).pipe(
      tap(() => {
        this._tasks.update(tasks => tasks.filter(t => t.id !== id));
      })
    );
  }
}
