// Get HTML elements
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const totalCount = document.getElementById("total-count");
const activeCount = document.getElementById("active-count");
const completedCount = document.getElementById("completed-count");

const filterButtons = document.querySelectorAll(".filter-btn");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let currentFilter = "all";

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display tasks on the page
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.type = "button";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";
        deleteButton.dataset.action = "delete";

        actions.append(editButton, deleteButton);
        li.append(checkbox, span, actions);

        taskList.appendChild(li);
    });

    emptyMessage.hidden = filteredTasks.length > 0;

    if (tasks.length === 0) {
        emptyMessage.textContent = "No tasks yet. Add your first task!";
    } else if (filteredTasks.length === 0) {
        emptyMessage.textContent = "No tasks in this category.";
    }

    updateCounts();
}

// Update task counters
function updateCounts() {
    totalCount.textContent = tasks.length;

    activeCount.textContent = tasks.filter(
        task => !task.completed
    ).length;

    completedCount.textContent = tasks.filter(
        task => task.completed
    ).length;
}

// CREATE: Add a new task
todoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
});

// EVENT DELEGATION: Handle task actions
taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const taskItem = button.closest(".task-item");
    const taskId = taskItem.dataset.id;

    // UPDATE: Edit task
    if (button.dataset.action === "edit") {
        const task = tasks.find(item => item.id === taskId);

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) {
            return;
        }

        const cleanText = updatedText.trim();

        if (cleanText === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = cleanText;
        saveTasks();
        renderTasks();
    }

    // DELETE: Remove task
    if (button.dataset.action === "delete") {
        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {
            tasks = tasks.filter(item => item.id !== taskId);

            saveTasks();
            renderTasks();
        }
    }
});

// UPDATE: Mark task as completed or active
taskList.addEventListener("change", function(event) {
    if (event.target.classList.contains("task-checkbox")) {
        const taskItem = event.target.closest(".task-item");
        const taskId = taskItem.dataset.id;

        const task = tasks.find(item => item.id === taskId);

        if (task) {
            task.completed = event.target.checked;
            saveTasks();
            renderTasks();
        }
    }
});

// FILTER: All, Active, Completed
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// Display saved tasks when the page loads
renderTasks();
