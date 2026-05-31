const Storage = require("./storage/Storage");
const TaskService = require("./services/TaskService");
const UserService = require("./services/UserService");

const storage = new Storage();

const taskService = new TaskService(storage);
const userService = new UserService(storage);

userService.createUser("Иван Петров", "Прораб");
userService.createUser("Анна Смирнова", "Инженер");

taskService.createTask(
    "Проверить поставку бетона",
    "Иван Петров",
    "Высокий",
    "В работе",
    "20.05.2026"
);

taskService.createTask(
    "Подготовить смету на материалы",
    "Анна Смирнова",
    "Средний",
    "Новая",
    "22.05.2026"
);

console.log("Список пользователей:");
console.log(userService.getAllUsers());

console.log("Список задач:");
console.log(taskService.getAllTasks());