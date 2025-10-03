const form = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoDate = document.getElementById('todo-date');
const todoList = document.getElementById('todo-list');
const filter = document.getElementById('filter');
const clearAllBtn = document.getElementById('clear-all');

// Tambah todo
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const task = todoInput.value;
  const date = todoDate.value;

  if(task === '' || date === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${task} - <small>${date}</small></span>
    <button class="delete">X</button>
  `;

  todoList.appendChild(li);

  // Hapus todo (per item)
  li.querySelector('.delete').addEventListener('click', () => {
    li.remove();
  });

  form.reset();
});

// Filter todo
filter.addEventListener('keyup', () => {
  const text = filter.value.toLowerCase();
  document.querySelectorAll('#todo-list li').forEach((li) => {
    const itemText = li.textContent.toLowerCase();
    li.style.display = itemText.includes(text) ? 'flex' : 'none';
  });
});

// Clear All
clearAllBtn.addEventListener('click', () => {
  todoList.innerHTML = '';
});
