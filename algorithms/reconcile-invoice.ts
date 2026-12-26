/**
 * Prompt 1: Reconcile invoice payments
You receive a list of invoices and a list of payment events. Return the amount paid and remaining balance for every invoice.

Types and function signature


function reconcile(
  invoices: Invoice[],
  payments: Payment[]
): InvoiceBalance[] {
  throw new Error("Not implemented");
}
Requirements
Count each eventId only once; payment events can be delivered more than once.
Repeated event IDs contain identical data.
Invoice IDs are unique, and every payment references an invoice in the supplied list.
Include invoices that have no payments.
Preserve the invoices' original order in the result.
Use integer cents in a single currency. Assume all amounts and totals fit safely in a JavaScript integer.
balanceCents = totalCents - paidCents. A negative balance represents an overpayment.
Example input and expected output
const invoices = [
  { invoiceId: "A", totalCents: 10000 },
  { invoiceId: "B", totalCents: 8000 },
  { invoiceId: "C", totalCents: 2000 }
];



const payments = [
  { eventId: "p1", invoiceId: "A", amountCents: 6000 },
  { eventId: "p1", invoiceId: "A", amountCents: 6000 }, // duplicate
  { eventId: "p2", invoiceId: "A", amountCents: 4000 },
  { eventId: "p3", invoiceId: "B", amountCents: 2500 }
];

// Expected output:
[
  { invoiceId: "A", paidCents: 10000, balanceCents: 0 },
  { invoiceId: "B", paidCents: 2500, balanceCents: 5500 },
  { invoiceId: "C", paidCents: 0, balanceCents: 2000 }
]

Ingest all the invoices. Create a storage object where the key is the invoice ID and the value is an object with paid sense and balance sense And invoice ID
Store shallow copies of each of those objects in an array called ordered storage.
Create a set where we add a token for each processed payment of event ID if event ID does not already exist in the set, then subtract the payment dot amount sense from invoice total cents.




Follow-up discussion
How would you persist invoices and payment events in a relational database? Describe the tables, relationships, constraints, and indexes you would use. How would you handle a payment event being delivered again in a later request?
 */

type Invoice = {
  invoiceId: string;
  totalCents: number;
};

type Payment = {
  eventId: string;
  invoiceId: string;
  amountCents: number;
};

type InvoiceBalance = {
  invoiceId: string;
  paidCents: number;
  balanceCents: number;
};

class InvoiceCalculator {
    invoiceBalanceStorage: Map<string, InvoiceBalance>
    processedPayments: Set<string>
    constructor() {
        this.invoiceBalanceStorage = new Map()
        this.processedPayments = new Set()
    }

    reconcile(invoices: Invoice[], payments: Payment[]): InvoiceBalance[] {
        for (const invoice of invoices) {
            const invoiceBalance = {
                invoiceId: invoice.invoiceId, 
                paidCents: 0,  
                balanceCents: invoice.totalCents
            }
            this.invoiceBalanceStorage.set(invoice.invoiceId, invoiceBalance)
        }

        for (const payment of payments) {
            if (!this.processedPayments.has(payment.eventId)) {
                let invoiceBalance = this.invoiceBalanceStorage.get(payment.invoiceId)!
                invoiceBalance.paidCents += payment.amountCents
                invoiceBalance.balanceCents -= payment.amountCents
                this.processedPayments.add(payment.eventId)
            }
        }

        return [...this.invoiceBalanceStorage.values()]
    }
}


const ivc = new InvoiceCalculator()
ivc.reconcile()