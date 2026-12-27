/**
 * 
 * Before coding, make sure your approach handles:
- Undoing a removal restores the original position.
- Removing and re-adding a flight appends it to the end.
- Multiple consecutive undos and redos.
- A new mutation after undo clears redo history.
- Empty history and no-op operations.

snapshots [
    [A]
    [A, B]
    [A, B, C]
]



 * 
 */


class Reservation {
    snapshots: Set<string>[]
    cursor: number

    constructor() {
        this.snapshots = [new Set<string>()]
        this.cursor = 0
    }

    addFlight(flightId: string): void {
        // grab the snapshot from wherever the cursor is
        const currFlights = this.snapshots[this.cursor]
        if (currFlights.has(flightId)) return
        // add teh new flight to a copy of that snapshot
        const newFlights = new Set<string>([...currFlights, flightId])
        // add the new shapshot to shapshots. 
        this.snapshots.splice(this.cursor + 1)
        this.snapshots.push(newFlights)
        this.cursor = this.snapshots.length - 1
        return
    }

    removeFlight(flightId: string): void {
        // grab the flightList from the cursor location
        const currFlights = this.snapshots[this.cursor]

        if (!currFlights.has(flightId)) return
        // make a copy of it 
        const newFlights = new Set<string>([...currFlights])
        // remove the flight we are looking for
        newFlights.delete(flightId)
        // update the cursor to the new position
        this.snapshots.splice(this.cursor + 1)
        // add the new flights tot eh cursor
        this.snapshots.push(newFlights)
        this.cursor = this.snapshots.length - 1
        return
    }

    undo(): void {
        if (this.cursor > 0) {
            this.cursor--
        }
        
    }

    redo(): void {
        if (this.cursor < this.snapshots.length - 1) {
            this.cursor++
        }
    }

    getItinerary(): string[] {
        return[...this.snapshots[this.cursor]]
    }
}


const r = new Reservation()
// Add
r.addFlight("A")
r.addFlight("B")
console.log(r.getItinerary()) // [A, B]


// remove and re add adds to end
const r1 = new Reservation()
r1.addFlight("A")
r1.addFlight("B")
r1.removeFlight("A")
r1.addFlight("A")
console.log(r1.getItinerary()) // [A, B]

// multiple consecutive undo and redo
const r2 = new Reservation()
r2.addFlight("A")
r2.addFlight("B")
r2.undo()
r2.undo()
r2.redo()
r2.redo()
console.log(r2.getItinerary()) // [A, B]


// multiple consecutive undo and redo
const r3 = new Reservation()
r3.addFlight("A")
r3.addFlight("B")
r3.undo()
r3.undo()
r3.addFlight("C")
r3.redo()
r3.redo()
console.log(r3.getItinerary()) // [C]
