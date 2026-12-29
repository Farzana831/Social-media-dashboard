import {getTodos }  from "./api.js";
let allTodos = [];

async function loadTodos() {
  try {
    const todos = await getTodos();
    allTodos = todos;

    displayTodos(todos);

  } catch (error) {
    console.error("Failed to load todos:", error);
  }
}
export {loadTodos} ; 

 function displayTodos(todos) {
  const todosContainer = document.querySelector("#todos-container");

  todosContainer.innerHTML = "";
  const totalTasks = allTodos.length;
  const completedTasks = allTodos.filter(todo => todo.completed).length;
  const pendingTasks = allTodos.filter(todo => !todo.completed).length;
  document.querySelector("#total-tasks").textContent = totalTasks;
  document.querySelector("#completed-tasks").textContent = completedTasks;
  document.querySelector("#pending-tasks").textContent = pendingTasks;

  todos.forEach(todo => {
    const task = document.createElement("p");

    if (todo.completed) {
      task.textContent = todo.title + " — Completed";
    } else {
      task.textContent = todo.title + " — Pending";
    }

    todosContainer.appendChild(task);
  });
 }  

 function filterTodos(status) {
    let filteredTodos; 
    if (status === "all") {
        filteredTodos = allTodos;
    } else if (status === "completed") {
        filteredTodos = allTodos.filter(todo => todo.completed);
    } else {
        filteredTodos = allTodos.filter(todo => !todo.completed) ;
    }
    displayTodos(filteredTodos);
 }
 document.querySelector("#all-todos").addEventListener("click", () => {
  filterTodos("all");
});

document.querySelector("#completed-todos").addEventListener("click", () => {
  filterTodos("completed");
});

document.querySelector("#pending-todos").addEventListener("click", () => {
  filterTodos("pending");
});
