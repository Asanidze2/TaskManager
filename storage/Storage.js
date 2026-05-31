class Storage {
    constructor() {
        this.tasks = [];
        this.users = [];
    }

    addTask(task) {
        this.tasks.push(task);
        return task;
    }

    updateTask(index, task) {
        if (!this.tasks[index]) {
            throw new Error("Задача не найдена");
        }

        this.tasks[index] = task;
        return this.tasks[index];
    }

    getTasks() {
        return this.tasks;
    }

    addUser(user) {
        this.users.push(user);
        return user;
    }

    updateUser(index, user) {
        if (!this.users[index]) {
            throw new Error("Пользователь не найден");
        }

        this.users[index] = user;
        return this.users[index];
    }

    getUsers() {
        return this.users;
    }
}

module.exports = Storage;