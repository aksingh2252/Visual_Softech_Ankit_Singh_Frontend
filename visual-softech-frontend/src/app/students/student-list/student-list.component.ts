import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import Swal from 'sweetalert2';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between mb-3">
        <h3>Student List</h3>
        <div>
          <button class="btn btn-success me-2" [routerLink]="['/create']">
            Add Student
          </button>
          <button class="btn btn-danger" (click)="logout()">Logout</button>
        </div>
      </div>

      <table class="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
            <th>State</th>
            <th>Phone</th>
            <th>Subjects</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let s of students">
            <td>{{ s.name }}</td>
            <td>{{ s.age }}</td>
            <td>{{ s.address }}</td>
            <td>{{ s.stateName }}</td>
            <td>{{ s.phoneNumber }}</td>
            <td>
              <span *ngFor="let sub of s.subjects" class="badge bg-info me-1">{{
                sub
              }}</span>
            </td>
            <td>
              <button
                class="btn btn-sm btn-primary me-1"
                [routerLink]="['/edit', s.studentId]"
              >
                Edit
              </button>
              <button
                class="btn btn-sm btn-danger"
                (click)="deleteStudent(s.studentId)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class StudentListComponent implements OnInit {
  students: any[] = [];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAll().subscribe((res) => (this.students = res));
  }

  deleteStudent(id: number) {
    Swal.fire({
      title: 'Are you sure you want to delete this record?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((r) => {
      if (r.isConfirmed) {
        this.studentService.delete(id).subscribe(() => {
          Swal.fire('Deleted!', 'Record deleted successfully', 'success');
          this.loadStudents();
        });
      }
    });
  }

  logout() {
    this.auth.logout();
  }
}
