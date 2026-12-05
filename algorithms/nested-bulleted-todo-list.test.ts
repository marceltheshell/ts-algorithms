import {TodoList} from "./nested-bulleted-todo-list.ts";

const tl = new TodoList()
tl.addTask("buy groceries")
console.assert(tl.getTask(1).id === 1, "get task Id 1") // no parent

tl.addTask("go to store")
tl.toggleTask(2)
console.assert(tl.getTask(2).completed === true, "can completed a task") // complete a task



function assertTaskDeleted(tl: TodoList, id: number): void {
    let errorThrown = false

    try {
        tl.getTask(id)
    } catch {
        errorThrown = true
    }
    console.assert(errorThrown === true, `error correctly thrown for task ${id}`)
}


const todo = new TodoList()
todo.addTask("Parent")      // 1
todo.addTask("Child A", 1)  // 2
todo.addTask("Child B", 1)  // 3
todo.addTask("Child C", 1)  // 4

todo.removeTask(1)

console.assert(todo.taskStorage.size === 0, "Subtree deletion failed")
console.assert(todo.rootTaskList.length === 0, "Root deletion failed")