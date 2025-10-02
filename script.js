
const TASKS_KEY = 'tasks_v1';

function getTasksFromStorage() {
  const raw = localStorage.getItem(TASKS_KEY);
  return raw ? JSON.parse(raw) : [];
}


function saveTasksToStorage(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}


function createTaskElement(task) {
  const li = document.createElement('li');
  li.dataset.id = task.id;

  
  const left = document.createElement('div');
  left.style.display = 'flex';
  left.style.alignItems = 'center';
  left.style.gap = '10px';

  const completeBtn = document.createElement('button');
  completeBtn.type = 'button';
  completeBtn.innerHTML = '✔'; 
  completeBtn.title = 'Complete / Undo';
  completeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleComplete(task.id);
  });

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = task.text;


  if (task.completed) span.classList.add('completed');

  left.appendChild(completeBtn);
  left.appendChild(span);

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    removeTask(task.id);
  });

  li.appendChild(left);
  li.appendChild(removeBtn);

  return li;
}


function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  const tasks = getTasksFromStorage();
  tasks.forEach(task => {
    list.appendChild(createTaskElement(task));
  });
}


function addTask() {
  const input = document.getElementById('taskInput');
  const raw = input.value;
  const text = raw ? raw.trim() : '';

  if (!text) {
    alert('What needs to be done?');
    input.focus();
    return;
  }

  const tasks = getTasksFromStorage();
  const newTask = {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
    text,
    completed: false
  };

  tasks.push(newTask);
  saveTasksToStorage(tasks);
  input.value = '';
  renderTasks();
  input.focus();
}


function toggleComplete(id) {
  const tasks = getTasksFromStorage();
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return;
  tasks[idx].completed = !tasks[idx].completed;
  saveTasksToStorage(tasks);
  renderTasks();
}


function removeTask(id) {
  let tasks = getTasksFromStorage();
  tasks = tasks.filter(t => t.id !== id);
  saveTasksToStorage(tasks);
  renderTasks();
}


document.addEventListener('DOMContentLoaded', () => {
  renderTasks();
  const input = document.getElementById('taskInput');
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
  });
});
