const Storage = require("../storage/Storage");
const TaskService = require("../services/TaskService");
const UserService = require("../services/UserService");

const storage = new Storage();

const taskService = new TaskService(storage);
const userService = new UserService(storage);

const user = userService.createUser("Иван Петров", "Прораб");

console.assert(user.name === "Иван Петров", "Ошибка: имя пользователя указано неверно");
console.assert(user.role === "Прораб", "Ошибка: роль пользователя указана неверно");

const task = taskService.createTask(
    "Проверить поставку бетона",
    "Иван Петров",
    "Высокий",
    "В работе",
    "20.05.2026"
);

console.assert(task.name === "Проверить поставку бетона", "Ошибка: название задачи указано неверно");
console.assert(task.executor === "Иван Петров", "Ошибка: исполнитель задачи указан неверно");
console.assert(task.priority === "Высокий", "Ошибка: приоритет задачи указан неверно");
console.assert(task.status === "В работе", "Ошибка: статус задачи указан неверно");
console.assert(task.deadline === "20.05.2026", "Ошибка: срок задачи указан неверно");

taskService.updateTask(
    0,
    "Проверить поставку кирпича",
    "Иван Петров",
    "Средний",
    "Новая",
    "25.05.2026"
);

const updatedTask = taskService.getAllTasks()[0];

console.assert(updatedTask.name === "Проверить поставку кирпича", "Ошибка: задача не обновилась");
console.assert(updatedTask.priority === "Средний", "Ошибка: приоритет не обновился");

console.log("Все тесты успешно пройдены");