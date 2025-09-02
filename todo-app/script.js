//Elements
const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

// Load saved tasks (if any)
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  list.innerHTML = '';
  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No tasks yet. Add one!';
    empty.className = 'empty';
    list.appendChild(empty);
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    const left = document.createElement('div');
    left.className = 'left';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = task.done;
const span = document.createElement('span');
    span.textContent = task.text;
    span.className = 'task-text';
    if (task.done) span.classList.add('completed');

    // Toggle complete
    cb.addEventListener('change', () => {
      task.done = cb.checked;
      save();
      render();
    });

    // Delete button
    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    });

    left.appendChild(cb);
    left.appendChild(span);
    li.appendChild(left);
    li.appendChild(del);
    list.appendChild(li);
  });
}

function addTask() {
  const text = input.value.trim();
  if (!text) {
    alert('Please enter a task');
    input.focus();
    return;
  }
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// First render
render();
