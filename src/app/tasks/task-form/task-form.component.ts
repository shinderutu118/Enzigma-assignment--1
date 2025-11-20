import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnChanges {

  @Input() task: Task | null = null;

  @Output() save = new EventEmitter<Task>();
  @Output() close = new EventEmitter<void>();

  // A local copy of task used in the form
  formData: Task = {
    id: 0,
    assignedTo: '',
    status: 'Not Started',
    dueDate: '',
    priority: 'Low',
    comments: ''
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (this.task) {
      // EDIT MODE — clone task
      this.formData = { ...this.task };
    } else {
      // CREATE MODE — reset form
      this.formData = {
        id: 0,
        assignedTo: '',
        status: 'Not Started',
        dueDate: '',
        priority: 'Low',
        comments: ''
      };
    }
  }

  get isEdit(): boolean {
    return this.formData.id !== 0;
  }

  submitForm() {
    this.save.emit(this.formData);
  }

  closeModal() {
    this.close.emit();
  }
}
