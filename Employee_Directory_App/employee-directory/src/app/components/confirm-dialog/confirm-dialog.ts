import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './confirm-dialog.html',
    styleUrl: './confirm-dialog.css'
})
export class ConfirmDialogComponent {
    @Input() title: string = 'Confirm';
    @Input() message: string = 'Are you sure?';
    @Input() show: boolean = false;
    @Output() confirmed = new EventEmitter<boolean>();

    onConfirm() {
        this.confirmed.emit(true);
    }

    onCancel() {
        this.confirmed.emit(false);
    }
}
