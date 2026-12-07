const KEY = 'tasks';
let tasks = JSON.parse(localStorage.getItem(KEY) || '[]');
let filter = 'all';

const list = document.getElementById('list');
const input = document.getElementById('new-task');
const left = document.getElementById('left');

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

function visible(f) {
  if (f === 'active') return tasks.filter((t) => !t.done);
  if (f === 'done') return tasks.filter((t) => t.done);
  return tasks;
}

function render(f = 'all') {
  list.innerHTML = '';
  for (const t of visible(f)) {
    const li = document.createElement('li');
    li.dataset.testid = 'task';
    li.setAttribute('data-testid', 'task');
    if (t.done) li.className = 'done';

    const box = document.createElement('input');
    box.type = 'checkbox';
    box.className = 'toggle';
    box.checked = t.done;
    box.addEventListener('change', () => {
      t.done = box.checked;
      save();
      render();
    });

    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = t.text;
    label.addEventListener('dblclick', () => edit(t, label));

    const del = document.createElement('button');
    del.className = 'delete';
    del.setAttribute('aria-label', 'Delete');
    del.textContent = '×';
    del.addEventListener('click', () => {
      tasks = tasks.filter((x) => x !== t);
      save();
      render();
    });

    li.append(box, label, del);
    list.append(li);
  }
  left.textContent = `${tasks.filter((t) => !t.done).length} left`;
}

function edit(t, label) {
  const field = document.createElement('input');
  field.className = 'edit';
  field.value = t.text;
  label.replaceWith(field);
  field.focus();
  let finished = false;
  const commit = () => {
    if (finished) return;
    finished = true;
    if (field.value.trim()) t.text = field.value.trim();
    save();
    render(filter);
  };
  const cancel = () => {
    if (finished) return;
    finished = true;
    render(filter);
  };
  field.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') commit();
    else if (e.key === 'Escape') cancel();
  });
  field.addEventListener('blur', commit);
}

function add(text) {
  if (!text.length) return;
  save();
  tasks.push({ text, done: false });
  render(filter);
}

document.getElementById('new-form').addEventListener('submit', (e) => {
  e.preventDefault();
  add(input.value);
  input.value = '';
});

for (const b of document.querySelectorAll('#filters button')) {
  b.addEventListener('click', () => {
    filter = b.dataset.filter;
    render(filter);
  });
}

document.getElementById('clear').addEventListener('click', () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render(filter);
});

render();
