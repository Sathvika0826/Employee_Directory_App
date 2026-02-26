import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { DepartmentBadgeComponent } from '../../components/department-badge/department-badge';
import { SalaryFormatPipe } from '../../pipes/salary-format.pipe';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog';

@Component({
    selector: 'app-employee-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, DepartmentBadgeComponent, SalaryFormatPipe, ConfirmDialogComponent],
    templateUrl: './employee-detail.html',
    styleUrl: './employee-detail.css'
})
export class EmployeeDetailComponent implements OnInit {
    employee: Employee | null = null;
    isLoading: boolean = true;
    showDeleteDialog: boolean = false;

    constructor(
        private employeeService: EmployeeService,
        private route: ActivatedRoute,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEmployee(+id);
        }
    }

    loadEmployee(id: number): void {
        this.employeeService.getEmployee(id).subscribe({
            next: (data) => {
                this.employee = data;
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

    confirmDelete(): void {
        this.showDeleteDialog = true;
    }

    onDeleteConfirmed(confirmed: boolean): void {
        if (confirmed && this.employee && this.employee.id) {
            this.employeeService.deleteEmployee(this.employee.id).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    console.error('Error deleting employee:', err);
                    this.showDeleteDialog = false;
                    this.cdr.markForCheck();
                }
            });
        } else {
            this.showDeleteDialog = false;
        }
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
