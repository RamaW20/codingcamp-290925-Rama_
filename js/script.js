const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const filterBtn = document.getElementById("filter-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");
const todoList = document.getElementById("todo-list");

let todos = [];
let isFiltered = false; // status filter pending

// render list
function renderTodos(data = todos) {
  todoList.innerHTML = "";
  if (data.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
    return;
  }

  data.forEach((todo, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "Done ✅" : "Pending ⏳"}</td>
      <td>
        <button onclick="toggleStatus(${index})">Toggle</button>
        <button onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

// tambah todo
addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please enter task and date!");
    return;
  }

  todos.push({ task, date, done: false });
  todoInput.value = "";
  dateInput.value = "";
  renderTodos();
  isFiltered = false;
  filterBtn.textContent = "Filter";
});

// toggle status
function toggleStatus(index) {
  todos[index].done = !todos[index].done;
  renderTodos(isFiltered ? todos.filter(todo => !todo.done) : todos);
}

// hapus task
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos(isFiltered ? todos.filter(todo => !todo.done) : todos);
}

// hapus semua
deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos();
  isFiltered = false;
  filterBtn.textContent = "Filter";
});

// filter pending toggle
filterBtn.addEventListener("click", () => {
  if (!isFiltered) {
    const pending = todos.filter(todo => !todo.done);
    renderTodos(pending);
    filterBtn.textContent = "Show All";
    isFiltered = true;
  } else {
    renderTodos(todos);
    filterBtn.textContent = "Filter";
    isFiltered = false;
  }
});

// render awal
renderTodos();
