<script lang="ts">
  type Task = {
    id: number;
    name: string;
    priority: string;
  };

  let tasks: Task[] = [];
  let taskName = '';
  let taskPriority = 'Medium';
  let editId: number | null = null;
  let editName = '';
  let editPriority = 'Medium';

  // Benchmarking fields
  let renderStart = 0;
  let updateStart = 0;
  let deleteStart = 0;
  let initialFill = false;

  import { onMount, tick } from 'svelte';
  onMount(async () => {
    if (!initialFill) {
      const N = 100; // Change to 100, 500, 1000 as needed
      const initialTasks = Array.from({ length: N }, (_, i) => ({
        id: Date.now() + i,
        name: `Task ${i + 1}`,
        priority: ['High', 'Medium', 'Low'][i % 3],
      }));
      renderStart = performance.now();
      tasks = initialTasks;
      initialFill = true;
      await tick();
      if (renderStart) {
        console.log('Initial render time (ms):', performance.now() - renderStart);
        renderStart = 0;
      }
    }
  });

  function addTask(e: Event) {
    e.preventDefault();
    if (!taskName.trim()) return;
    tasks = [
      ...tasks,
      { id: Date.now(), name: taskName.trim(), priority: taskPriority },
    ];
    taskName = '';
    taskPriority = 'Medium';
  }

  function deleteTask(id: number) {
    tasks = tasks.filter((t) => t.id !== id);
  }

  function updateMany() {
    if (tasks.length < 50) return;
    updateStart = performance.now();
    tasks = tasks.map((t, i) =>
      i < 50 ? { ...t, name: t.name + ' (updated)' } : t
    );
    tick().then(() => {
      if (updateStart) {
        console.log('Update 50 tasks time (ms):', performance.now() - updateStart);
        updateStart = 0;
      }
    });
  }

  function deleteMany() {
    if (tasks.length < 50) return;
    deleteStart = performance.now();
    tasks = tasks.slice(50);
    tick().then(() => {
      if (deleteStart) {
        console.log('Delete 50 tasks time (ms):', performance.now() - deleteStart);
        deleteStart = 0;
      }
    });
  }

  function startEdit(task: Task) {
    editId = task.id;
    editName = task.name;
    editPriority = task.priority;
  }

  function updateTask(e: Event) {
    e.preventDefault();
    if (editId === null || !editName.trim()) return;
    tasks = tasks.map((t) =>
      t.id === editId ? { ...t, name: editName.trim(), priority: editPriority } : t
    );
    editId = null;
    editName = '';
    editPriority = 'Medium';
  }

  function cancelEdit() {
    editId = null;
    editName = '';
    editPriority = 'Medium';
  }
</script>

<div class="todo-app">
  <h1>Svelte To-Do List</h1>
  <form on:submit={addTask} class="todo-form">
    <input
      type="text"
      bind:value={taskName}
      placeholder="Task name"
      required
    />
    <select bind:value={taskPriority}>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>
    <button type="submit">Add Task</button>
  </form>

  <div style="margin: 1em 0;">
    <button on:click={updateMany}>Update 50 Tasks</button>
    <button on:click={deleteMany} style="margin-left: 8px;">Delete 50 Tasks</button>
  </div>
  <ul class="todo-list">
    {#each tasks as task (task.id)}
      <li class={`priority-${task.priority.toLowerCase()}`}>
        {#if editId === task.id}
          <form on:submit={updateTask} class="edit-form">
            <input
              type="text"
              bind:value={editName}
              required
            />
            <select bind:value={editPriority}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit">Save</button>
            <button type="button" on:click={cancelEdit}>Cancel</button>
          </form>
        {:else}
          <span>
            <strong>{task.name}</strong> ({task.priority})
          </span>
          <button on:click={() => startEdit(task)}>Edit</button>
          <button on:click={() => deleteTask(task.id)}>Delete</button>
        {/if}
      </li>
    {/each}
  </ul>
</div>
