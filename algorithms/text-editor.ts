/**
 * 
 * Implement a TextEditor class that starts with empty text and supports:

append(text: string): void — Add the string to the end, preserving spaces.

delete(count: number): void — Remove the last count characters. If count exceeds the text length, remove all characters.

getText(): string — Return the current text.

undo(): void — Reverse the most recent applied edit.

redo(): void — Reapply the most recently undone edit.

Requirements:

Support multiple consecutive undo and redo operations.

Undo or redo with no available operation should do nothing.

Making a new edit after undo discards any remaining redo history.

Undo and redo must not create new history entries.

Assume ASCII text and nonnegative integer deletion counts.

Appending an empty string or deleting zero characters should do nothing and leave history unchanged.
Product decisions: 
- append accepts whole strings of whatever length
- delete accepts a param which removes a number of chars
 - if we hit redo and there is no edits to redo, its a no-op
 - we can 
 * 
 */

type Edit = {
    command: "append" | "delete"
    text:string
}


class TextEditor {
    storage: string[];
    cursor: number;
    edits: Edit[];
    constructor() {
        this.storage = []
        this.edits = []
        this.cursor = this.edits.length - 1    
    }

    append(text: string): void {
        if (text.length === 0) return // return early if input is empty
        this.storage.push(...text)
        this.edits.splice(this.cursor + 1) // append chooses a new direction so discard any old edits
        this.edits.push({command: "append", text: text})
        this.cursor = this.edits.length - 1
        return
    }

    delete(numOfChars: number): void {
        numOfChars = Math.min(numOfChars, this.storage.length)
        if (numOfChars === 0) return
        const chars = this.storage.splice(this.storage.length - numOfChars, numOfChars)
        this.edits.splice(this.cursor + 1) // delete chooses a new direction so discard any old edits
        this.edits.push({command: "delete", text: chars.join("")})
        this.cursor = this.edits.length - 1
        
        return
    } 

    getText(): string {
        return this.storage.join("")
    }

    undo(): void {
        if (this.cursor < 0) {
            return
        }
        
        const edit = this.edits[this.cursor]
        if (edit.command === 'append') { // delete
            const len = edit.text.length
            this.storage.splice(this.storage.length - len, len)
        } else { 
            // append
            this.storage.push(...edit.text)
        }
        this.cursor--
        return
    }

    redo(): void {
        if (this.cursor === this.edits.length - 1) {
            return 
        }

        this.cursor++
        const edit = this.edits[this.cursor] 
        if (edit.command === 'append') {
            // append
            this.storage.push(...edit.text)
        } else {
            // delete
            const len = edit.text.length
            this.storage.splice(this.storage.length - len, len)
        }
        return
    }

}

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
