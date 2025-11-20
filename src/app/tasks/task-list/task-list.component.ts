import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskFormComponent } from '../task-form/task-form.component';
import { DeleteConfirmComponent } from '../delete-confirm/delete-confirm.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, DatePipe, TaskFormComponent, DeleteConfirmComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  tasks: Task[] = [];
  openDropdown: number | null = null;

  showModal = false;          
  deleteModal = false;        
selectedTask: Task | null = null;
  deleteTaskId: number | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }

  toggleDropdown(id: number, event: Event) {
    event.stopPropagation();
    this.openDropdown = this.openDropdown === id ? null : id;
  }

  /* CREATE */
  addTask() {
    this.selectedTask = {
      id: 0,
      assignedTo: '',
      status: 'Not Started',
      dueDate: '',
      priority: 'Low',
      comments: ''
    };

    this.showModal = true;
    this.openDropdown = null;
  }

  /* EDIT */
  editTask(id: number, event: Event) {
    event.stopPropagation();

    const task = this.taskService.getTaskById(id);
    if (task) {
      this.selectedTask = { ...task };
      this.showModal = true;
    }

    this.openDropdown = null;
  }

  /* OPEN DELETE MODAL */
  openDeleteModal(id: number, event: Event) {
    event.stopPropagation();

    this.deleteTaskId = id;
    this.deleteModal = true;
    this.openDropdown = null;
  }

  /* SAVE (Create/Update) */
  saveTask(task: Task) {
    if (task.id) {
      this.taskService.updateTask(task);
    } else {
      this.taskService.addTask(task);
    }

    this.tasks = this.taskService.getTasks();
    this.showModal = false;
  }

  closeModal() {
    this.showModal = false;
  }

  /* CONFIRM DELETE */
  confirmDelete() {
    if (this.deleteTaskId !== null) {
      this.taskService.deleteTask(this.deleteTaskId);
      this.tasks = this.taskService.getTasks();
    }
    this.deleteModal = false;
  }
}
