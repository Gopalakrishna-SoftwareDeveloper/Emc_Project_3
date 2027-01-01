
// STEP 1: Select HTML Elements

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const message = document.querySelector("#message");
const emptyMessage = document.querySelector("#emptyMessage");

const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");
const pendingCount = document.querySelector("#pendingCount");

const filterButtons = document.querySelectorAll(".filter-btn");


// STEP 2: Create Default Tasks

let tasks = [
    {
        id: 1,
        title: "Complete JavaScript practice",
        completed: false
    },
    {
        id: 2,
        title: "Build my personal portfolio",
        completed: false
    },
    {
        id: 3,
        title: "Learn Tailwind CSS",
        completed: true
    },
    {
        id: 4,
        title: "Upload project to GitHub",
        completed: false
    },
    {
        id: 5,
        title: "Revise HTML and CSS concepts",
        completed: true
    }
];

let currentFilter = "all";


// STEP 3: Add New Task

function addTask(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {

        message.textContent = "Please enter a task first!";

        return;
    }

    message.textContent = "";

    const newTask = {
        id: Date.now(),
        title: taskName,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    displayTasks();
}


// STEP 4: Display Tasks

function displayTasks() {

    taskList.textContent = "";

    let visibleTasks = [];

    // Filter Tasks

    for (let i = 0; i < tasks.length; i++) {

        if (currentFilter === "all") {

            visibleTasks.push(tasks[i]);

        }

        else if (
            currentFilter === "pending" &&
            !tasks[i].completed
        ) {

            visibleTasks.push(tasks[i]);

        }

        else if (
            currentFilter === "completed" &&
            tasks[i].completed
        ) {

            visibleTasks.push(tasks[i]);

        }

    }


    // Create Task Cards

    for (let i = 0; i < visibleTasks.length; i++) {

        const task = visibleTasks[i];

        const taskCard = document.createElement("div");

        taskCard.className =
            "bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3";


        // Left Section

        const leftSection = document.createElement("div");

        leftSection.className =
            "flex items-center gap-3 min-w-0";


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.className =
            "w-5 h-5 accent-teal-400 cursor-pointer shrink-0";

        checkbox.dataset.id = task.id;

        checkbox.dataset.action = "complete";


        // Task Title

        const title = document.createElement("p");

        title.textContent = task.title;

        title.className =
            "text-sm font-medium break-words";

        if (task.completed) {

            title.classList.add(
                "line-through",
                "text-slate-500"
            );

        }

        else {

            title.classList.add("text-slate-200");

        }


        leftSection.append(checkbox, title);


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className =
            "bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg text-sm transition shrink-0";

        deleteButton.dataset.id = task.id;

        deleteButton.dataset.action = "delete";


        // Add Elements to Card

        taskCard.append(leftSection, deleteButton);

        taskList.append(taskCard);

    }


    // Empty Message

    emptyMessage.classList.toggle(
        "hidden",
        visibleTasks.length !== 0
    );


    // Update Statistics

    updateStatistics();

}


// STEP 5: Update Task Statistics

function updateStatistics() {

    let completed = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed) {

            completed++;

        }

    }

    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;

    completedCount.textContent = completed;

    pendingCount.textContent = pending;

}


// STEP 6: Delete Individual Task

taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || button.dataset.action !== "delete") {

        return;
    }

    const taskId = Number(button.dataset.id);

    tasks = tasks.filter(function(task) {

        return task.id !== taskId;

    });

    displayTasks();

});


// STEP 7: Complete Task

taskList.addEventListener("change", function(event) {

    if (event.target.dataset.action !== "complete") {

        return;
    }

    const taskId = Number(event.target.dataset.id);

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === taskId) {

            tasks[i].completed = event.target.checked;

            break;

        }

    }

    displayTasks();

});


// STEP 8: Filter Tasks

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // Reset Button Styles

        filterButtons.forEach(function(btn) {

            btn.className =
                "filter-btn bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm";

        });


        // Highlight Active Filter

        button.className =
            "filter-btn bg-teal-500 text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold";

        displayTasks();

    });

});


// STEP 9: Connect Add Task Form

taskForm.addEventListener("submit", addTask);


// STEP 10: Display Initial Tasks

displayTasks();

