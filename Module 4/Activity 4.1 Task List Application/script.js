// ===============================
// Task List Application Script
// ===============================

// Get references to DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    // Create new list item
    const li = document.createElement("li");
    li.textContent = taskText;

    // Add remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.marginLeft = "10px";

    // Attach remove function to button
    removeBtn.addEventListener("click", function() {
        removeTask(li);
    });

    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}

// Function to remove a task
function removeTask(taskElement) {
    taskList.removeChild(taskElement);
}

// Event listener for Add Task button
addTaskBtn.addEventListener("click", addTask);
