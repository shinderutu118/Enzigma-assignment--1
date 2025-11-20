import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-delete-confirm',
  imports: [],
  templateUrl: './delete-confirm.component.html',
  styleUrl: './delete-confirm.component.css'
})
export class DeleteConfirmComponent {
@Output() confirm = new EventEmitter<void>();
@Output() close = new EventEmitter<void>();

}
