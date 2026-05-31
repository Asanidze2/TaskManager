let tasks = [];
let users = [];
function addTask(name, executor, priority, status, deadline) {
    let task = {
        name: name,
        executor: executor,
        priority: priority,
        status: status,
        deadline: deadline
    };
    tasks.push(task);
    return task;
}
function updateTask(index, name, executor, priority, status, deadline) {
    tasks[index].name = name;
    tasks[index].executor = executor;
    tasks[index].priority = priority;
    tasks[index].status = status;
    tasks[index].deadline = deadline;
    return tasks[index];
}
function addUser(name, role) {
    let user = {
        name: name,
        role: role
    };
    users.push(user);
    return user;
}
function updateUser(index, name, role) {
    users[index].name = name;
    users[index].role = role;

    return users[index];
}
function getTasks() {
    return tasks;
}

function getUsers() {
    return users;
}

addUser("Иван Петров", "Прораб");
addTask("Проверить поставку бетона", "Иван Петров", "Высокий", "В работе", "20.05.2026");

console.log(tasks);
console.log(users);