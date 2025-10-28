import { Routes } from '@angular/router';

import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './login/login/login.component';
import { StudentListComponent } from './students/student-list/student-list.component';
import { StudentFormComponent } from './students/student-form/student-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'students',
    component: StudentListComponent,
    canActivate: [authGuard],
  },
  { path: 'create', component: StudentFormComponent, canActivate: [authGuard] },
  {
    path: 'edit/:id',
    component: StudentFormComponent,
    canActivate: [authGuard],
  },
];
