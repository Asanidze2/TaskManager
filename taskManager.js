let tasks = [];
let users = [];
function createTaskObject(name, executor, priority, status, deadline) {
    return {
        name: name,
        executor: executor,
        priority: priority,
        status: status,
        deadline: deadline
    };
}
function createUserObject(name, role) {
    return {
        name: name,
        role: role
    };
}
function addTask(name, executor, priority, status, deadline) {
    const task = createTaskObject(name, executor, priority, status, deadline);
    tasks.push(task);
    return task;
}
function updateTask(index, name, executor, priority, status, deadline) {
    tasks[index] = createTaskObject(name, executor, priority, status, deadline);
    return tasks[index];
}
function addUser(name, role) {
    const user = createUserObject(name, role);
    users.push(user);
    return user;
}
function updateUser(index, name, role) {
    users[index] = createUserObject(name, role);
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