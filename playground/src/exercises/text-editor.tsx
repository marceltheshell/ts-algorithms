import { TextEditor } from "../../../algorithms/text-editor.ts"
import { useState } from "react";

export default function App() {
    const [input, setInput] = useState("");
    const [text, setText] = useState("");
    const [editor] = useState(() => new TextEditor());

    return (
      
      <div style={{width:"300px", margin: "60px auto"}}>
        <input
            style={{width:"180px", padding:"8px"}}
            value={input}
            onChange={(e) => setInput(e.target.value)}
        />
        <div style={{display:"flex", gap:"8px"}}>
          <button 
          style={{padding:"8px", margin:"8px", borderRadius:"4px"}}
          onClick={() => {
            editor.append(input)
            setText(editor.getText())
            setInput("")
          }}>
            Append
          </button>
          <button
          style={{padding:"8px", margin:"8px", borderRadius:"4px"}}
          onClick={() => {
            editor.delete(1)
            setText(editor.getText())
          }}>
            Delete
          </button>
          <button
          style={{padding:"8px", margin:"8px", borderRadius:"4px"}}
          onClick={() => {
            editor.undo()
            setText(editor.getText())
          }}>
            Undo
          </button>
          <button
          style={{padding:"8px", margin:"8px", borderRadius:"4px"}}
          onClick={() => {
            editor.redo()
            setText(editor.getText())
          }}>
            Redo
          </button>
        </div>
        <p style={{ whiteSpace: "pre-wrap" }}>
          {text}
        </p>
        
      </div>
    );
}