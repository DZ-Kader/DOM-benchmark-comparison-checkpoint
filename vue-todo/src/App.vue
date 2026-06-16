<script setup lang="ts">
import { ref } from 'vue';

type Task = {
  id: number;
  name: string;
  priority: string;
};

const tasks = ref<Task[]>([]);
const taskName = ref('');
const taskPriority = ref('Medium');
const editId = ref<number|null>(null);
const editName = ref('');
const editPriority = ref('Medium');

// Benchmarking refs
const renderStart = ref(0);
const updateStart = ref(0);
const deleteStart = ref(0);
const initialFill = ref(false);

import { onMounted, nextTick } from 'vue';
onMounted(() => {
  if (!initialFill.value) {
    const N = 100; // Change to 100, 500, 1000 as needed
    const initialTasks = Array.from({ length: N }, (_, i) => ({
      id: Date.now() + i,
      name: `Task ${i + 1}`,
      priority: ['High', 'Medium', 'Low'][i % 3],
    }));
    renderStart.value = performance.now();
    tasks.value = initialTasks;
    initialFill.value = true;
    nextTick(() => {
      if (renderStart.value) {
        console.log('Initial render time (ms):', performance.now() - renderStart.value);
        renderStart.value = 0;
      }
    });
  }
});

function addTask(e: Event) {
  e.preventDefault();
  if (!taskName.value.trim()) return;
  tasks.value.push({
    id: Date.now(),
    name: taskName.value.trim(),
    priority: taskPriority.value,
  });
  taskName.value = '';
  taskPriority.value = 'Medium';
}

function deleteTask(id: number) {
  tasks.value = tasks.value.filter((t) => t.id !== id);
}

function updateMany() {
  if (tasks.value.length < 50) return;
  updateStart.value = performance.now();
  tasks.value = tasks.value.map((t, i) =>
    i < 50 ? { ...t, name: t.name + ' (updated)' } : t
  );
  nextTick(() => {
    if (updateStart.value) {
      console.log('Update 50 tasks time (ms):', performance.now() - updateStart.value);
      updateStart.value = 0;
    }
  });
}

function deleteMany() {
  if (tasks.value.length < 50) return;
  deleteStart.value = performance.now();
  tasks.value = tasks.value.slice(50);
  nextTick(() => {
    if (deleteStart.value) {
      console.log('Delete 50 tasks time (ms):', performance.now() - deleteStart.value);
      deleteStart.value = 0;
    }
  });
}

function startEdit(task: Task) {
  editId.value = task.id;
  editName.value = task.name;
  editPriority.value = task.priority;
}

function updateTask(e: Event) {
  e.preventDefault();
  if (editId.value === null || !editName.value.trim()) return;
  tasks.value = tasks.value.map((t) =>
    t.id === editId.value ? { ...t, name: editName.value.trim(), priority: editPriority.value } : t
  );
  editId.value = null;
  editName.value = '';
  editPriority.value = 'Medium';
}

function cancelEdit() {
  editId.value = null;
  editName.value = '';
  editPriority.value = 'Medium';
}
</script>

<template>
  <div class="todo-app">
    <h1>Vue To-Do List</h1>
    <form @submit="addTask" class="todo-form">
      <input
        type="text"
        v-model="taskName"
        placeholder="Task name"
        required
      />
      <select v-model="taskPriority">
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit">Add Task</button>
    </form>

    <div style="margin: 1em 0;">
      <button @click="updateMany">Update 50 Tasks</button>
      <button @click="deleteMany" style="margin-left: 8px;">Delete 50 Tasks</button>
    </div>
    <ul class="todo-list">
      <li v-for="task in tasks" :key="task.id" :class="'priority-' + task.priority.toLowerCase()">
        <template v-if="editId === task.id">
          <form @submit="updateTask" class="edit-form">
            <input
              type="text"
              v-model="editName"
              required
            />
            <select v-model="editPriority">
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit">Save</button>
            <button type="button" @click="cancelEdit">Cancel</button>
          </form>
        </template>
        <template v-else>
          <span>
            <strong>{{ task.name }}</strong> ({{ task.priority }})
          </span>
          <button @click="startEdit(task)">Edit</button>
          <button @click="deleteTask(task.id)">Delete</button>
        </template>
      </li>
    </ul>
  </div>
</template>
