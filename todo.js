const todos = [
    {
        id: 1,
        title: "belajar git",
        done: false
    },
    {
        id: 2,
        title: "belajar react",
        done: false
    }
]

function addtodo(title){
    const newtodo = {id: todos.length + 1, title: title, done: false};
    todos.push(newtodo)
}

addtodo("latihan git")
console.log(todos)