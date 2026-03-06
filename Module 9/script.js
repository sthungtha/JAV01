// Activity 9.1 - To-Do List Application

// Array to store tasks
let tasks = [];

// Counter for example tasks
let exampleCounter = 1;

// Add a new task
function addTask() {
  const task = document.getElementById("taskInput").value;

  if (task) {
    tasks.push(task);      // Add to array
    displayTasks();        // Refresh list

    // Increment example task and refill input
    exampleCounter++;
    document.getElementById("taskInput").value = "Example Task " + exampleCounter;
  }
}

// Display all tasks
function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = ""; // Clear list

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");

    removeBtn.onclick = () => {
      removeTask(index);
    };

    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}

// Remove a task by index
function removeTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

