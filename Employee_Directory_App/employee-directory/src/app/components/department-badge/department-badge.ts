import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-department-badge',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './department-badge.html',
    styleUrl: './department-badge.css'
})
export class DepartmentBadgeComponent {
    @Input() department: string = '';

    get badgeClass(): string {
        const dept = this.department.toLowerCase();
        const classMap: Record<string, string> = {
            'engineering': 'badge-engineering',
            'design': 'badge-design',
            'marketing': 'badge-marketing',
            'hr': 'badge-hr',
            'finance': 'badge-finance'
        };
        return classMap[dept] || 'badge-default';
    }
}
