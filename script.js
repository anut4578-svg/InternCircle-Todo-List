// InternCircle Project 02 — Interactive To-Do List with LocalStorage
const STORAGE_KEY = "interncircle-todo-tasks";
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");
const emptyState = document.getElementById("empty-state");

// Load previously saved tasks when the page opens.
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}
let tasks = loadTasks();

// Save the current tasks in the browser.
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Build each task row using DOM manipulation.
function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = "task-item";
  if (task.completed) item.classList.add("completed");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark ${task.text} as complete`);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  item.append(checkbox, text, deleteButton);
  return item;
}

// Display tasks and update the counters.
function renderTasks() {
  taskList.replaceChildren();
  tasks.forEach(task => taskList.appendChild(createTaskElement(task)));
  const completed = tasks.filter(task => task.completed).length;
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  completedCount.textContent = `${completed} completed`;
  emptyState.hidden = tasks.length > 0;
}

// Add a new task.
function addTask(text) {
  tasks.push({
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    text,
    completed: false
  });
  saveTasks();
  renderTasks();
}

// Toggle a task between complete and incomplete.
function toggleTask(taskId) {
  tasks = tasks.map(task =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete a task.
function deleteTask(taskId) {
  tasks = tasks.filter(task => task.id !== taskId);
  saveTasks();
  renderTasks();
}

// Form submission supports both clicking Add task and pressing Enter.
taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

// Render saved tasks on initial page load.
renderTasks();
