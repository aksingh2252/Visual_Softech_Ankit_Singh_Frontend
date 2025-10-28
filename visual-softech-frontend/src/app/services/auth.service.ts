import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'https://localhost:44377/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
    this.http.post<any>(`${this.baseUrl}/login`, { username, password })
      .subscribe({
        next: res => {
          localStorage.setItem('token', res.token);
          this.router.navigate(['/students']);
        },
        error: () => Swal.fire('Error', 'Invalid Username or Password', 'error')
      });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
