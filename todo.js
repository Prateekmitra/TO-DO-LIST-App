const a = document.getElementById('add');
const t = document.getElementById('new');

// Load saved tasks when the page opens
window.onload = function() {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(value => createTask(value));
};

function add() {
  const value = a.value.trim();
  if (value === '') {
    alert('You must enter a task');
    return;
  }
  createTask(value);
  saveTask(value);
  a.value = '';
}

function createTask(value) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.innerText = value;
  li.appendChild(span);

  const db = document.createElement('button');
  db.innerText = 'delete';
  db.classList.add('delete-btn');
  db.onclick = function() {
    li.remove();
    deleteTask(value);
  };

  li.ondblclick = function() {
    const p = prompt('Change task:', span.innerText);
    if (p && p.trim() !== '') {
      deleteTask(value);
      span.innerText = p;
      saveTask(p);
    }
  };

  li.appendChild(db);
  t.appendChild(li);
}

function saveTask(task) {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(savedTasks));
}

function deleteTask(task) {
  let savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks = savedTasks.filter(t => t !== task);
  localStorage.setItem('tasks', JSON.stringify(savedTasks));
}