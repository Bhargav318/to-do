// ================================
// Advanced To-Do List
// CRUD + Local Storage + Filters
// ================================

// Select Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

// Application State
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Add Task
addTaskBtn.addEventListener("click", addTask);

// Add Task on Enter Key
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Filter Buttons
filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        document.querySelector(".filter-btn.active").classList.remove("active");

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();

    });
});

// Event Delegation
taskList.addEventListener("click", function (e) {

    const li = e.target.closest("li");

    if (!li) return;

    const index = li.dataset.index;

    // Delete
    if (e.target.classList.contains("delete-btn")) {

        tasks.splice(index, 1);

        saveTasks();

        displayTasks();

    }

    // Edit
    if (e.target.classList.contains("edit-btn")) {

        const updated = prompt("Edit Task", tasks[index].text);

        if (updated && updated.trim() !== "") {

            tasks[index].text = updated.trim();

            saveTasks();

            displayTasks();

        }

    }

    // Complete
    if (e.target.classList.contains("complete-check")) {

        tasks[index].completed = e.target.checked;

        saveTasks();

        displayTasks();

    }

});

// Create Task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    displayTasks();

}

// Save
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Display
function displayTasks() {

    taskList.innerHTML = "";

    let filtered = tasks;

    if (currentFilter === "active") {

        filtered = tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filtered = tasks.filter(task => task.completed);

    }

    filtered.forEach(task => {

        const originalIndex = tasks.indexOf(task);

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.dataset.index = originalIndex;

        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    class="complete-check"
                    ${task.completed ? "checked" : ""}>

                <span>${task.text}</span>

            </div>

            <div class="task-right">

                <button class="edit-btn">

                    Edit

                </button>

                <button class="delete-btn">

                    Delete

                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}

// Initial Load
displayTasks();