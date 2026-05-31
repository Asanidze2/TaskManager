class TaskService {
    constructor(storage) {
        this.storage = storage;
    }

    createTask(name, executor, priority, status, deadline) {
        this.validateTaskData(name, executor, priority, status, deadline);

        const task = {
            name: name,
            executor: executor,
            priority: priority,
            status: status,
            deadline: deadline
        };

        return this.storage.addTask(task);
    }

    updateTask(index, name, executor, priority, status, deadline) {
        this.validateTaskData(name, executor, priority, status, deadline);

        const updatedTask = {
            name: name,
            executor: executor,
            priority: priority,
            status: status,
            deadline: deadline
        };

        return this.storage.updateTask(index, updatedTask);
    }

    getAllTasks() {
        return this.storage.getTasks();
    }

    validateTaskData(name, executor, priority, status, deadline) {
        if (!name || !executor || !priority || !status || !deadline) {
            throw new Error("Все поля задачи должны быть заполнены");
        }
    }
}

module.exports = TaskService;