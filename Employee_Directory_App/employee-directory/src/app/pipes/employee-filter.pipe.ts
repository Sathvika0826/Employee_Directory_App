import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../models/employee.model';

@Pipe({
    name: 'employeeFilter',
    standalone: true
})
export class EmployeeFilterPipe implements PipeTransform {
    transform(employees: Employee[], searchTerm: string, filterDepartment: string): Employee[] {
        if (!employees) return [];

        let filtered = employees;

        if (searchTerm && searchTerm.trim() !== '') {
            const term = searchTerm.toLowerCase().trim();
            filtered = filtered.filter(emp =>
                emp.name.toLowerCase().includes(term) ||
                emp.email.toLowerCase().includes(term) ||
                emp.designation.toLowerCase().includes(term)
            );
        }

        if (filterDepartment && filterDepartment !== 'All') {
            filtered = filtered.filter(emp => emp.department === filterDepartment);
        }

        return filtered;
    }
}
