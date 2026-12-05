/**
 * Nested Bulleted To-Do List
Difficulty: Medium
Time limit: 45 minutes
Language: TypeScript
Problem Description
Design and implement an in-memory to-do list system that supports nested tasks.

Unlike a traditional flat to-do list, tasks can contain subtasks, and those subtasks can contain additional subtasks, with no fixed nesting limit.

For example:
[ ] Plan vacation
    [ ] Book flights
    [ ] Book accommodation
        [x] Research hotels
        [ ] Make reservation
    [x] Check passport

[ ] Buy groceries
    [x] Buy milk
    [ ] Buy eggs


Requirements
Implement a TodoList class that supports the following operations:
1. addTask(text, parentId?) — Creates a task. If parentId is provided, add it as a child of that task. Otherwise, add it at the root level.
2. removeTask(id) — Removes a task and all its nested subtasks.
3. toggleTask(id) — Toggles a task between completed and incomplete.
4. getTask(id) — Retrieves a task by its unique ID.
5. getAllTasks() — Returns the complete nested to-do list, preserving its hierarchy.
Constraints
- Every task must have a unique ID.
- Each task contains text and a completed/incomplete status.
- Tasks can be nested to arbitrary depth.
- Tasks should preserve their insertion order.
- All data is stored in memory.
- You may use standard TypeScript data structures.
 * 
 * Task
 * - parent: Task | null
 * - complete: bool
 * - text: string
 * - id: number
 * - children: Task[]
 * 
 * 
 * TodoList
 * - taskList: Task[]
 * - taskStorage: Map<number(taksId), Task>. 
 * - currentId
 * 
 * a
 *   b
 *     c
 *   d
 * 
 * addTask(text:str, parentId?:number) :void
 * - create a Task node and add it to the parents children if parent id is passed (time O(n))
 * - if parent id is not passed, add it to the top level
 
* removeTask(id:number): void
- crawl through teh task list and remove a task (time O(n))
 * 
toggleTask(id): Task
- check the taskList for the taskId and toggle the field (O (1))
 
* getTask(id: number) : Task — Retrieves a task by its unique ID.
- grab a task by id from taskList (O(1))

getAllTasks(): Task[][] 
- BFS through the TaskStorage and store all the tasks in an [][]
*/

export type Task = {
    id: number
    completed: boolean
    text: string
    parentId: number | null
    children: Task[]
}

export class TodoList {
    rootTaskList: Task[]
    taskStorage: Map<number, Task>
    counter: number
    constructor() {
        this.rootTaskList = [] 
        this.taskStorage = new Map()
        this.counter = 1
    }

    addTask(text: string, parentId?: number): void {
        const task = {
            id: this.counter,
            completed: false,
            text: text,
            parentId:  parentId ?? null,
            children: []
        }

        if (parentId === undefined) {
            this.rootTaskList.push(task)
        } else {
            const parentTask = this.taskStorage.get(parentId)
            if (!parentTask) {
                throw new Error('Parent task not found')
            }
            parentTask.children.push(task)
        }
        this.taskStorage.set(this.counter, task)
        this.counter++
        return
    }

    getTask(id: number): Task {
        const task = this.taskStorage.get(id)
        if (!task) {
            throw new Error('Task not found')
        }
        return task
    }

    toggleTask(id:number): Task {
        const task = this.taskStorage.get(id)
        if (!task) {
            throw new Error('Task not found')
        }
        task.completed = !task.completed
        return task
    }

    removeTask(id: number): void {
        const task = this.taskStorage.get(id)
        if (!task) {
            return
        }

        // remove id from parent
        const parentTaskId = task.parentId
        if (parentTaskId !== null) {
            const taskParent = this.taskStorage.get(parentTaskId)
            if (!taskParent) return
            const filtered = taskParent.children.filter((child) => child.id !== id)
            taskParent.children = filtered
        } else {
            // remove from root task list
            const filtered = this.rootTaskList.filter((rootTask) => rootTask.id !== id)
            this.rootTaskList = filtered
        }

        // remove children ONLY from the taskStorage.  We don't care about the children arrays. 
        this.removeFromStorage(task)
        return
    }

    getAllTasks(): Task[] {
        return this.rootTaskList
    }

    private removeFromStorage(task: Task): void {
        for (const child of task.children) {
            this.removeFromStorage(child)    
        }
        this.taskStorage.delete(task.id)
        return
    }
}