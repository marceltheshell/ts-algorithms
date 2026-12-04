import { TextEditor } from "./text-editor";


const editor = new TextEditor()
editor.undo()
editor.append("hello") 
editor.append(" world")
console.assert(editor.getText() === "hello world", `both appends should be preserved got ${JSON.stringify(editor.getText())}`)
editor.delete(6)
console.assert(editor.getText() === "hello", `delete should work got ${JSON.stringify(editor.getText())}`)
editor.append(" world")
editor.undo()
console.assert(editor.getText() === "hello", `undo append should work got ${JSON.stringify(editor.getText())}`)
editor.delete(6)
editor.undo()
console.assert(editor.getText() === "hello", `undo delete should work got ${JSON.stringify(editor.getText())}`)
editor.append(" world")
editor.append(" hi")
console.assert(editor.getText() === "hello world hi", `append should work got ${JSON.stringify(editor.getText())}`)
editor.undo()
editor.undo()
console.assert(editor.getText() === "hello", `undo twice should work got ${JSON.stringify(editor.getText())}`)
editor.append(" world")
editor.append(" hi")
editor.undo()
editor.redo()
console.assert(editor.getText() === "hello world hi", `redo should work got ${JSON.stringify(editor.getText())}`)


const test = new TextEditor()
test.append("hello")
test.append("b") // hellob
test.undo() // hello
test.append("c") // helloc

test.undo() // hello
console.assert(test.getText() === "hello")

test.undo()
console.assert(
    test.getText() === "",
    `Expected empty text, got ${JSON.stringify(test.getText())}`
)