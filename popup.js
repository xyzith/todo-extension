import "./todo-item.js";

const listEl = document.getElementById("todo-list");
const form = document.getElementById("add-form");
const input = document.getElementById("new-title");

let todos = [];

const save = () => chrome.storage.local.set({ todos });

const render = () => {
  listEl.innerHTML = "";

  const sorted = [
    ...todos.filter(t => !t.completed),
    ...todos.filter(t => t.completed)
  ];
  console.log(sorted)

  sorted.forEach(todo => {
    const item = document.createElement("todo-item");
    item.todo = todo;

    item.addEventListener("change", e => {
      Object.assign(todo, e.detail);
      todo.completed = todo.wip && todo.done;
      save();
      render();
    });

    item.addEventListener("delete", () => {
      todos = todos.filter(t => t.id !== todo.id);
      save();
      render();
    });

    listEl.appendChild(item);
  });
};

chrome.storage.local.get("todos", data => {
  todos = data.todos || [];
  render();
});

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!input.value.trim()) {
    alert('請輸入內容');
    return;
  }
  console.log('Add clicked', input.value);
  todos.push({
    id: crypto.randomUUID(),
    title: input.value,
    wip: false,
    done: false,
    completed: false
  });
  input.value = "";
  save();
  render();
});


document.getElementById('open-tab').addEventListener('click', () => {
  chrome.tabs.create({
    url: chrome.runtime.getURL('popup.html')
  })
})
