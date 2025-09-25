let todos = [];

if (localStorage.getItem("todos")) {
  todos = JSON.parse(localStorage.getItem("todos"));
  updateDisplay();
} else {
  todos = [];
}

document.getElementById("todo-form").addEventListener("submit", getTodo);

function getTodo(event) {
  event.preventDefault();
  const value = document.getElementById("todo-input").value;
  if (value !== "") {
    todos.push(value);
    updateDisplay();
    document.getElementById("todo-input").value = "";
  }
}

function removeTodo(index) {
  todos.splice(index, 1);
  updateDisplay();
}

function updateDisplay() {
  const container = document.getElementById("todo-container");
  container.innerHTML = "";
  todos.forEach((todo, index) => {
    const todoDiv = document.createElement("div");
    const p = document.createElement("p");
    p.innerText = todo;

    const del = document.createElement("button");
    del.innerText = "✖";
    del.addEventListener("click", () => removeTodo(index));

    todoDiv.appendChild(p);
    todoDiv.appendChild(del);
    container.appendChild(todoDiv);
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}
