/*
Coding Exercise: Document Manager
Difficulty: Medium
Time limit: 45 minutes
Language: TypeScript

Problem description
You are building a simplified document management system for a productivity application like Notion. Users should be able to create, manage, and access their documents through a common interface.

Design and implement a DocumentManager class that manages documents in memory.

Requirements
The system should allow users to:

Create a new document with a title and text content.
Retrieve a specific document.
Update an existing document.
Delete a document.
Retrieve a collection of all existing documents.
Search for documents.
Constraints
All data should be stored in memory.
Each document must be uniquely identifiable.
The system should handle invalid operations appropriately.
No external libraries, database, or UI are required.
Expectations
Clarify the product requirements with your interviewer.
Define your data model and public interface.
Explain your choice of data structures.
Implement the core functionality.
Write simple tests covering standard operations and edge cases.
Discuss the time and space complexity of your implementation.
Follow-up challenges
If you finish early, consider how you would extend the system to support:

Document version history.
Restoring deleted documents.
Organizing documents into folders.
Method signatures, search behavior, ordering, validation, and other product decisions are intentionally undefined. This is a simulated Notion interview exercise, not a verified official interview question.




Document
- id
- title 
- text


DocumentManager


- get(id): Document
- post(title, text)
- put(id, payload: {}): Document
- delete(id): void
- listDocuments(): Document[]

{

docId: [{DateTime, ManagedDocument}]
}



*/


type ManagedDocument = {
    id: number,
    title: string,
    text: string
    active: boolean
}

type DocumentUpdates = {
    title?: string,
    text?: string
}

type Version = {
    timestamp: number,
    val: ManagedDocument
}

class DocumentManager {
    storage: Map<number, ManagedDocument>
    counter: number
    versions: Version[]
    constructor() {
        this.versions = []
        this.storage = new Map()
        this.counter = 1
    }

    createDocument(title: string, text: string): ManagedDocument {
        const doc = {
            id: this.counter,
            title: title,
            text: text,
            active: true
        }
        this.storage.set(this.counter, doc)
        this.versions.push({timestamp: Date.now(), val: {...doc}})
        this.counter++
        return doc
    }

    getDocument(id: number): ManagedDocument {
        const doc = this.storage.get(id)
        if (!doc || !doc.active) throw new Error("No doc exists by that id") 
        return doc
    }

    updateDocument(id: number, payload: DocumentUpdates): ManagedDocument {
        const doc = this.getDocument(id)
        const keys = Object.keys(payload)
        if(keys.length === 0) throw new Error ("need to include a field to update")
        if (payload.title) doc.title = payload.title
        if (payload.text) doc.text = payload.text 
        this.versions.push({timestamp: Date.now(), val: {...doc}})
        return doc
    }

    deleteDocument(id: number): void {
        const doc = this.getDocument(id)
        this.versions.push({timestamp: Date.now(), val: {...doc}})
        doc.active = false
        return
    }

    retrieveDeletedDocument(id: number): ManagedDocument {
        const doc = this.getDocument(id)
        if (!doc) throw new Error("No doc exists by that id") 
        doc.active = true
        this.versions.push({timestamp: Date.now(), val: {...doc}})
        return doc
    }

    listDocuments(): ManagedDocument[] {
        return [...this.storage.values()]
    }

    searchDocuments(query: string): ManagedDocument[] {
        const q = query.toLowerCase()
        const docs = [...this.storage.values()].filter((doc) => {
            return (doc.text.toLowerCase().includes(q) 
            || doc.title.toLowerCase().includes(q))
            && doc.active
        })
        return docs
    }

}



const dm = new DocumentManager()
dm.createDocument("hello world", "this is my hello.  Yay!")
console.assert(dm.storage.get(1), `should have a document with id 1`)

dm.deleteDocument(1)
console.assert(dm.storage.size === 0, `should have a document with id 1`)

dm.createDocument("hello world", "this is my hello.  Yay!")
dm.createDocument("hello again", "this is my second hello.  Yay!")
console.assert(dm.listDocuments().length === 2, `should return 2 documents`)


dm.updateDocument(2, {title: "hello third time"})
console.assert(dm.storage.get(2).title === "hello third time", `title should have been change to hello third time`)

    

