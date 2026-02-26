import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'salaryFormat',
    standalone: true
})
export class SalaryFormatPipe implements PipeTransform {
    transform(value: number): string {
        if (value == null) return '';
        return '₹' + value.toLocaleString('en-IN');
    }
}
