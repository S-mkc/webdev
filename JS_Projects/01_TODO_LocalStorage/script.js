document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const toDoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("Task")) || [];

  tasks.forEach((task) => renderTask(task));

  addTaskButton.addEventListener("click", () => {
    const taskTest = todoInput.value.trim();
    if (taskTest === "") return;

    const newTask = {
      id: Date.now(),
      text: taskTest,
      IsCompleted: false,
    };
    tasks.push(newTask);
    addTasks();
    todoInput.value = "";
    console.log(tasks);
  });

  //Add to local storage
  function addTasks() {
    localStorage.setItem("Task", JSON.stringify(tasks));
  }

  //read from localstorage
  function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.IsCompleted) li.classList.add("completed");
    li.innerHTML = `
    <span>${task.text}</span>
    <button>delete</button>`;
    toDoList.appendChild(li);
  }
});
