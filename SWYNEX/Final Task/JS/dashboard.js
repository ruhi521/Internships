const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const searchTask = document.getElementById("searchTask");

let tasks = [];

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {

    const storedTasks =
        localStorage.getItem("tasks");

    if(storedTasks){

        tasks = JSON.parse(
            storedTasks
        );

        renderTasks();
    }
}

addTaskBtn.addEventListener("click", addTask);

function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
    text: taskText,
    priority: priorityInput.value,
    dueDate: dueDateInput.value,
    completed: false
};

    tasks.push(task);

saveTasks();

taskInput.value = "";

renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    if(tasks.length === 0){

    taskList.innerHTML = `
        <li class="empty-state">
            No tasks yet. Add your first task!
        </li>
    `;

    updateStatistics();
    return;
}

    const searchText = searchTask.value.toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.classList.add("task-item");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div>
                <strong>${task.text}</strong>
                <br>
                Priority:
<span class="
    priority
    ${task.priority.toLowerCase()}
">
    ${task.priority}
</span>
                <br>
                Due: ${task.dueDate || "No Date"}
            </div>

            <div>
                <button
    class="action-btn complete-btn"
    onclick="toggleTask(${index})"
>
    Complete
</button>

<button
    class="action-btn delete-btn"
    onclick="deleteTask(${index})"
>
    Delete
</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStatistics();
}

searchTask.addEventListener("input", renderTasks);

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    renderTasks();
}

function deleteTask(index) {

    tasks.splice(index,1);

    saveTasks();

    renderTasks();
}
loadTasks();

function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const completionRate =
        total === 0
        ? 0
        : Math.round(
            (completed / total) * 100
          );

    document.getElementById(
        "totalTasks"
    ).textContent = total;

    document.getElementById(
        "completedTasks"
    ).textContent = completed;

    document.getElementById(
        "pendingTasks"
    ).textContent = pending;

    document.getElementById(
        "completionRate"
    ).textContent =
        completionRate + "%";
}

