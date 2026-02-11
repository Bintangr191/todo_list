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
    if (!title || title.trim() === ""){
        console.log("judul todo no empty");
        return;
    }

    const newtodo = {id: todos.length + 1, title: title, done: false};
    todos.push(newtodo)
}

addtodo("latihan git")
console.log(todos)
