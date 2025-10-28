import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5 col-md-4">
      <h3 class="text-center mb-3">Login</h3>
      <div class="card p-3 shadow">
        <input type="text" class="form-control mb-2" [(ngModel)]="username" placeholder="Username">
        <input type="password" class="form-control mb-3" [(ngModel)]="password" placeholder="Password">
        <button class="btn btn-primary w-100" (click)="onLogin()">Login</button>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private auth: AuthService) {}
  onLogin() {
    this.auth.login(this.username, this.password);
  }
}
