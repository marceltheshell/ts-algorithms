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
    flights: Set<string>
    snapshots: Set<string>[]

    constructor() {
        this.flights = new Set()
        this.snapshots = []
    }

    addFlight(flightd: string): void {
        this.flights.add(flightd)
        this.snapshots.push(this.flights)
        return
    }

    removeFlight(flightId: string): void {
        this.flights.delete(flightId) 
        this.snapshots.push(this.flights)
        return
    }

    getItinerary(): string[] {
        return[...this.flights]
    }
}


const r = new Reservation()
