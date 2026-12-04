import NestedTodo  from './exercises/nested-todo.tsx'
import { useState } from "react";

export default function App() {
    const [input, setInput] = useState("");
    const [text, setText] = useState("");

    return (<NestedTodo />);
}