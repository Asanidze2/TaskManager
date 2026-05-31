class UserService {
    constructor(storage) {
        this.storage = storage;
    }

    createUser(name, role) {
        this.validateUserData(name, role);

        const user = {
            name: name,
            role: role
        };

        return this.storage.addUser(user);
    }

    updateUser(index, name, role) {
        this.validateUserData(name, role);

        const updatedUser = {
            name: name,
            role: role
        };

        return this.storage.updateUser(index, updatedUser);
    }

    getAllUsers() {
        return this.storage.getUsers();
    }

       validateUserData(name, role) {
        if (!name || !role) {
            throw new Error("Имя пользователя и роль должны быть заполнены");
        }
    }

    authenticateUser(name, role) {
        const users = this.storage.getUsers();

        return users.some(user => user.name === name && user.role === role);
    }
}

module.exports = UserService;