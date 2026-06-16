
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Task = {
  id: number;
  name: string;
  priority: string;
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [CommonModule, FormsModule],
  standalone: true,
})
export class AppComponent {
  tasks: Task[] = [];
  taskName = '';
  taskPriority = 'Medium';
  editId: number | null = null;
  editName = '';
  editPriority = 'Medium';

  // Benchmarking fields
  renderStart = 0;
  updateStart = 0;
  deleteStart = 0;
  initialFill = false;

  constructor() {
    // Initial render benchmark
    setTimeout(() => {
      if (!this.initialFill) {
        const N = 100; // Change to 100, 500, 1000 as needed
        const initialTasks = Array.from({ length: N }, (_, i) => ({
          id: Date.now() + i,
          name: `Task ${i + 1}`,
          priority: ['High', 'Medium', 'Low'][i % 3],
        }));
        this.renderStart = performance.now();
        this.tasks = initialTasks;
        this.initialFill = true;
        setTimeout(() => {
          if (this.renderStart) {
            console.log('Initial render time (ms):', performance.now() - this.renderStart);
            this.renderStart = 0;
          }
        });
      }
    });
  }

  addTask(e: Event) {
    e.preventDefault();
    if (!this.taskName.trim()) return;
    this.tasks.push({
      id: Date.now(),
      name: this.taskName.trim(),
      priority: this.taskPriority,
    });
    this.taskName = '';
    this.taskPriority = 'Medium';
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  // Update benchmark
  updateMany() {
    if (this.tasks.length < 50) return;
    this.updateStart = performance.now();
    this.tasks = this.tasks.map((t, i) =>
      i < 50 ? { ...t, name: t.name + ' (updated)' } : t
    );
    setTimeout(() => {
      if (this.updateStart) {
        console.log('Update 50 tasks time (ms):', performance.now() - this.updateStart);
        this.updateStart = 0;
      }
    });
  }

  // Delete benchmark
  deleteMany() {
    if (this.tasks.length < 50) return;
    this.deleteStart = performance.now();
    this.tasks = this.tasks.slice(50);
    setTimeout(() => {
      if (this.deleteStart) {
        console.log('Delete 50 tasks time (ms):', performance.now() - this.deleteStart);
        this.deleteStart = 0;
      }
    });
  }

  startEdit(task: Task) {
    this.editId = task.id;
    this.editName = task.name;
    this.editPriority = task.priority;
  }

  updateTask(e: Event) {
    e.preventDefault();
    if (this.editId === null || !this.editName.trim()) return;
    this.tasks = this.tasks.map((t) =>
      t.id === this.editId ? { ...t, name: this.editName.trim(), priority: this.editPriority } : t
    );
    this.editId = null;
    this.editName = '';
    this.editPriority = 'Medium';
  }

  cancelEdit() {
    this.editId = null;
    this.editName = '';
    this.editPriority = 'Medium';
  }
}
