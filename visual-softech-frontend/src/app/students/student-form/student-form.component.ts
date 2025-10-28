import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { StudentService } from '../../services/student.service';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html',
})
export class StudentFormComponent implements OnInit {
  student: any = {
    name: '',
    age: 0,
    address: '',
    state: 0,
    phoneNumber: '',
    subjects: [''],
  };
  states: any[] = [];
  isEdit = false;

  private studentService = inject(StudentService);
  private stateService = inject(StateService);
  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    // Load states from backend
    this.stateService.getStates().subscribe((res: any) => {
      this.states = res;
      console.log(this.states);
    });

    // Load student data if editing
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.studentService
        .getById(+id)
        .subscribe((res: any) => (this.student = res));
    }
  }

  addSubject() {
    this.student.subjects.push('');
  }
  removeSubject(i: number) {
    if (this.student.subjects.length > 1) this.student.subjects.splice(i, 1);
  }
  trackByIndex(index: number) {
    return index;
  }

  onSubmit() {
    if (!this.isEdit) {
      this.studentService.create(this.student).subscribe(() => {
        Swal.fire('Success', 'Student added successfully!', 'success');
        this.router.navigate(['/students']);
      });
    } else {
      Swal.fire({
        title: 'Enter Password to Update',
        input: 'password',
        inputPlaceholder: 'Enter password (72991)',
        showCancelButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          const pwd = result.value;
          this.studentService
            .update(this.student.studentId, this.student, pwd)
            .subscribe({
              next: () => {
                Swal.fire('Updated!', 'Record updated successfully', 'success');
                this.router.navigate(['/students']);
              },
              error: () =>
                Swal.fire('Error', 'Wrong Password or Unauthorized', 'error'),
            });
        }
      });
    }
  }
}
