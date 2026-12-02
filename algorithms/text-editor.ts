/**
 * Do we want to store edits as words or as characters?
 * For delete, do we want to delete the last char,  word, or a specific number of characters?
 * 
 * 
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
        this.cursor++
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
            delete(edit.val.length)
        }
        this.cursor--
    }
}

const editor = new TextEditor()
editor.append("hello") 
editor.append(" world")
console.assert(editor.getText() === "hello world", "both appends should be preserved")
editor.delete(6)
console.log(editor.getText())
console.assert(editor.getText() === "hello", "delete should work")
editor.append(" goodbye")
editor.undo()


