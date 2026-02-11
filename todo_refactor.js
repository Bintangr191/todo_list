const todoManager = {
    todos: [
        { id: 1, title: "belajar git", done: false },
        { id: 2, title: "belajar react", done: false }
    ],

    add(title) {
        if (!title || title.trim() === "") {
            console.log("judul todo tidak boleh kosong");
            return;
        }

        this.todos.push({
            id: this.todos.length + 1,
            title,
            done: false
        });
    },

    getAll() {
        return this.todos;
    },

    toggleDone(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) todo.done = !todo.done;
    },

    remove(id) {
        this.todos = this.todos.filter(t => t.id !== id);
    }
};

todoManager.add("latihan refactor");
console.log(todoManager.todos);