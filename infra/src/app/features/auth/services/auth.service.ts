import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../models/user.model';
import { environment } from '../../../core/environment';
import { map, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private _currentUser = signal<User | null>(this.getStoredUser());
  currentUser = this._currentUser.asReadonly();
  
  isAuthenticated = computed(() => !!this._currentUser());

  login(email: string, password: string) {
    return this.http.get<any[]>(`${environment.apiUrl}/users?email=${email}`).pipe(
      map(users => {
        const user = users.find(u => u.password === password);
        if (user) {
          // Remove password before storing
          const { password, ...userWithoutPassword } = user;
          this.setUser(userWithoutPassword);
          return true;
        }
        return false;
      }),
      catchError(() => of(false))
    );
  }

  logout() {
    this.setUser(null);
    this.router.navigate(['/login']);
  }

  private setUser(user: User | null) {
    this._currentUser.set(user);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }

  private getStoredUser(): User | null {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }
}
