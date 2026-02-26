import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './employee-form.html',
    styleUrl: './employee-form.css'
})
export class EmployeeFormComponent implements OnInit {
    employeeForm!: FormGroup;
    isEditMode: boolean = false;
    employeeId: number | null = null;
    isLoading: boolean = false;
    isSaving: boolean = false;
    departments: string[] = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance'];

    constructor(
        private fb: FormBuilder,
        private employeeService: EmployeeService,
        private router: Router,
        private route: ActivatedRoute,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.initForm();
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.employeeId = +id;
            this.loadEmployee(this.employeeId);
        }
    }

    initForm(): void {
        this.employeeForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', [Validators.required]],
            department: ['', [Validators.required]],
            designation: ['', [Validators.required]],
            salary: [null, [Validators.required, Validators.min(10000)]],
            dateOfJoining: ['', [Validators.required]],
            avatar: ['']
        });
    }

    loadEmployee(id: number): void {
        this.isLoading = true;
        this.employeeService.getEmployee(id).subscribe({
            next: (employee) => {
                this.employeeForm.patchValue(employee);
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err) => {
                console.error('Error loading employee:', err);
                this.isLoading = false;
                this.cdr.markForCheck();
                this.router.navigate(['/']);
            }
        });
    }

    onSubmit(): void {
        if (this.employeeForm.invalid) {
            this.employeeForm.markAllAsTouched();
            this.cdr.markForCheck();
            return;
        }

        this.isSaving = true;
        const employeeData: Employee = this.employeeForm.value;

        if (this.isEditMode && this.employeeId) {
            this.employeeService.updateEmployee(this.employeeId, { ...employeeData, id: this.employeeId }).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    console.error('Error updating employee:', err);
                    this.isSaving = false;
                    this.cdr.markForCheck();
                }
            });
        } else {
            this.employeeService.addEmployee(employeeData).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    console.error('Error adding employee:', err);
                    this.isSaving = false;
                    this.cdr.markForCheck();
                }
            });
        }
    }

    get f() {
        return this.employeeForm.controls;
    }
}
