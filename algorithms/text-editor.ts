/**
Product decisions: 
- append accepts whole strings of whatever length
- delete accepts a param which removes a number of chars
 - if we hit redo and there is no edits to redo, its a no-op
 - we can 
 * 
 */


type Edit = {
    command: "append" | "delete",
    val: string
}

class TextEditor {
    storage: string[];
    edits: Edit[];
    cursor: number;

    constructor() {
        this.storage = []
        this.edits = []
        this.cursor = this.edits.length - 1
    }

    append(val:string) {
        this.storage.push(...val)
        this.edits.push({command: "append", val: val})
        this.cursor = this.edits.length - 1
    }
                        

    delete(numberOfDeletions: number) {
        const deletedChars = this.storage.splice(this.storage.length -  numberOfDeletions, numberOfDeletions)
        this.edits.push({command: "delete", val: deletedChars.join("") })
    }

    getText() {
        return this.storage.join("")
    }

    undo() {
        const edit = this.edits[this.cursor]
        if (!edit) {
            return
        }

        if (edit.command === 'append') {
            const editLength = edit.val.length
            this.storage.splice(this.storage.length - editLength, editLength)
        } else { // delete so we add 
            const text = edit.val
            this.storage.push(...text)
        }
        this.cursor--
    }

    redo() {
        console.log(this.edits, this.cursor)
        if (this.cursor === this.edits.length - 1) {
            return 
        }
        this.cursor++
        const edit = this.edits[this.cursor]
        if (edit.command === 'append') {
            const text = edit.val
            this.storage.push(...text)
        } else { // delete so we add 
            const editLength = edit.val.length
            this.storage.splice(this.storage.length - editLength, editLength)
        }
        
    }
}

const editor = new TextEditor()
editor.append("hello") 
editor.append(" world")
console.assert(editor.getText() === "hello world", `both appends should be preserved got ${JSON.stringify(editor.getText())}`)
editor.delete(6)
console.assert(editor.getText() === "hello", `delete should work got ${JSON.stringify(editor.getText())}`)
editor.append(" goodbye")
console.assert(editor.getText() === "hello goodbye", `append again shoudl work got ${JSON.stringify(editor.getText())}`)
editor.undo()
console.assert(editor.getText() === "hello", `undo shoudl work got ${JSON.stringify(editor.getText())}`)
editor.redo()
console.assert(editor.getText() === "hello goodbye", `redo shoudl work got ${JSON.stringify(editor.getText())}`)


