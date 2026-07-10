window.addEventListener('load', () => {
    refreshTasksList();
});

const addTaskButtom = document.getElementById('add-task-button');
addTaskButtom.addEventListener('click', (event) => {
    const input = document.getElementById("task-input");
    saveTask({
        id: getUniqueId(),
        title: input.value,
        isCompleted: false,
    });

    input.value = "";
    refreshTasksList();
});

const refreshTasksList = () => {
    const tasklist = document.querySelector('.task-list');
    let itemsHtmlString = '';
    for (let task of loadTasks()) {
        const itemString = `
        <li class="task-list-item">
            <input type="checkbox" ${task.isCompleted ? "checked" : ""} onchange="changeItemStatus('${task.id}', ${task.isCompleted ? false : true})">
            <p>${task.title}</p>
            <button onclick="deleteItem('${task.id}')">Delete</button>
        </li>
        `;

        itemsHtmlString += itemString;
    }

    tasklist.innerHTML = itemsHtmlString;   
};

const changeItemStatus = (id, status) => {
    changeCompletionStatus(id, status);
    refreshTasksList();
};

const deleteItem = (id) => {
    deleteTask(id);
    refreshTasksList();
};

const getUniqueId = () => crypto.randomUUID();

const loadTasks = () => {
    const savedDataString = localStorage.getItem('tasks');
    const savedTasks = JSON.parse(savedDataString);
    return savedTasks || [];
};

const saveTask = (task) => {
    const tasks = loadTasks();
    tasks.unshift(task);

    localStorage.setItem('tasks', JSON.stringify(tasks));
};

const findIndexOfTask = (tasks, id) => {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) return i;
    }

    return -1;
}

const changeCompletionStatus = (id, status) => {
    const tasks = loadTasks();
    const index = findIndexOfTask(tasks, id);

    if (index == -1) return;

    const task = tasks[index];
    task.isCompleted = status;

    tasks[index] = task;
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

const deleteTask = (id) => {
    const tasks = loadTasks()
    const index = findIndexOfTask(tasks, id);

    if(index == -1) return;

    tasks.splice(index,1)
    localStorage.setItem('tasks', JSON.stringify(tasks))
};