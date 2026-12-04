import { useState } from "react";
import { TodoList, type Task } from "../../../algorithms/nested-bulleted-todo-list.ts"

function TaskItem({ task }: { task: { text: string } }) {
  return (
    <li>
        {task.text}
        {task.children.length > 0 && (
            <ul>
                {task.children.map((child) => {
                    <TaskItem key={child.id} task={child} />
                })}
            </ul>
        )}
    </li>
  );
}

export default function NestedTodo() {
    const [input, setInput] = useState("");
    const [tl] = useState(() => new TodoList);

    return (
        <main>
            <h1>Nested Todo App</h1>
            <input
                style={{padding:"15px"}}
                value={input}
                onChange={(e) => setInput(e.target.value)}>
            </input>
            <button
            style={{margin:"15px", padding:"15px"}}
            onClick={() => {
                tl.addTask(input)
                setInput("")
            }}>
                Add Todo
            </button>
            <ul style={{ listStylePosition: "inside", paddingLeft: 16 }}>
                { tl.getAllTasks().map((task) => 
                    <TaskItem key={task.id} task={task} />
                )}
            </ul>
            
        </main> 
    );
}