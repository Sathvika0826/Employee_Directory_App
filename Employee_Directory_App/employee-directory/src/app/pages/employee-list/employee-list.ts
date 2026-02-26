import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeFilterPipe } from '../../pipes/employee-filter.pipe';
import { SalaryFormatPipe } from '../../pipes/salary-format.pipe';
import { DepartmentBadgeComponent } from '../../components/department-badge/department-badge';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        FormsModule,
        EmployeeFilterPipe,
        SalaryFormatPipe,
        DepartmentBadgeComponent,
        ConfirmDialogComponent
    ],
    templateUrl: './employee-list.html',
    styleUrl: './employee-list.css'
})
export class EmployeeListComponent implements OnInit {
    employees: Employee[] = [];
    searchTerm: string = '';
    filterDepartment: string = 'All';
    departments: string[] = ['All', 'Engineering', 'Design', 'Marketing', 'HR', 'Finance'];
    isLoading: boolean = true;
    showDeleteDialog: boolean = false;
    employeeToDelete: Employee | null = null;
    toastMessage: string = '';
    showToast: boolean = false;

    constructor(
        private employeeService: EmployeeService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.loadEmployees();
    }

    loadEmployees(): void {
        this.isLoading = true;
        this.employeeService.getEmployees().subscribe({
            next: (data) => {
                this.employees = data;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err) => {
                console.error('Error loading employees:', err);
                this.isLoading = false;
                this.cdr.markForCheck();
            }
        });
    }

    confirmDelete(employee: Employee): void {
        this.employeeToDelete = employee;
        this.showDeleteDialog = true;
    }

    onDeleteConfirmed(confirmed: boolean): void {
        if (confirmed && this.employeeToDelete && this.employeeToDelete.id) {
            this.employeeService.deleteEmployee(this.employeeToDelete.id).subscribe({
                next: () => {
                    this.employees = this.employees.filter(e => e.id !== this.employeeToDelete!.id);
                    this.displayToast(`${this.employeeToDelete!.name} has been removed.`);
                    this.employeeToDelete = null;
                    this.showDeleteDialog = false;
                    this.cdr.markForCheck();
                },
                error: (err) => {
                    console.error('Error deleting employee:', err);
                    this.showDeleteDialog = false;
                    this.cdr.markForCheck();
                }
            });
        } else {
            this.showDeleteDialog = false;
            this.employeeToDelete = null;
        }
    }

    displayToast(message: string): void {
        this.toastMessage = message;
        this.showToast = true;
        setTimeout(() => {
            this.showToast = false;
            this.cdr.markForCheck();
        }, 3000);
    }

    getInitials(name: string): string {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    getAvatarColor(name: string): string {
        const colors = [
            'linear-gradient(135deg, #667eea, #764ba2)',
            'linear-gradient(135deg, #f093fb, #f5576c)',
            'linear-gradient(135deg, #4facfe, #00f2fe)',
            'linear-gradient(135deg, #43e97b, #38f9d7)',
            'linear-gradient(135deg, #fa709a, #fee140)',
            'linear-gradient(135deg, #a18cd1, #fbc2eb)',
            'linear-gradient(135deg, #ffecd2, #fcb69f)',
            'linear-gradient(135deg, #ff9a9e, #fecfef)'
        ];
        const index = name.charCodeAt(0) % colors.length;
        return colors[index];
    }
}
