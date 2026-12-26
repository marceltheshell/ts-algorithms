/**
 * Prompt 2: Merge service coverage periods
Each record describes a period of service coverage for one customer. Return the smallest set of continuous coverage periods for each customer.

Types and function signature
type Period = {
  customerId: string;
  start: number;
  end: number;
};

function mergeCoverage(periods: Period[]): Period[] {
  throw new Error("Not implemented");
}
Requirements
Merge overlapping periods belonging to the same customer.
Also merge adjacent periods: [1, 4) and [4, 7) become [1, 7).
Preserve gaps between periods.
Never combine periods belonging to different customers.
Return results sorted by customer ID, then start time.
Do not modify the input array or its objects.
Assume integer timestamps with start < end. Periods are half-open: the start timestamp is included and the end timestamp is excluded.
Example input and expected output
const periods = [
{ customerId: "A", start: 1, end: 4 },  
 { customerId: "A", start: 3, end: 6 }
{ customerId: "A", start: 6, end: 8 },
 { customerId: "A", start: 10, end: 12 },
{ customerId: "B", start: 2, end: 5 },
  
  
  
];

// Expected output:
[
  { customerId: "A", start: 1, end: 8 },
  { customerId: "A", start: 10, end: 12 },
  { customerId: "B", start: 2, end: 5 }
]
Follow-up discussion

Process
 sort throught the periods, starting with start time and 

walk through periods
  { customerId: "A", start: 10, end: 12 },
   
  if no record for customer A, create one 
  else 
    grab the customer's time most recent time  {1, 8}

    if newStart <= oldEnd
        update oldEnd to newEnd
    else 
        add a new interval 



{
customerId: {startTime, endTime}
A : [{1, 8} {10, 12}]
B : [{2, 5} ]

}

 */


type Period = {
  customerId: string;
  start: number;
  end: number;
};

const periods: Period[]  = [
{ customerId: "A", start: 1, end: 4 },  
 { customerId: "A", start: 3, end: 6 },
{ customerId: "A", start: 6, end: 8 },
 { customerId: "A", start: 10, end: 12 },
{ customerId: "B", start: 2, end: 5 }
]
  
function mergeCoverage(periods: Period[]): Period[] {
  const storage: Map<string, Period[]> = new Map()

    const sortedPeriods = periods.sort((a, b) => a.customerId.localeCompare(b.customerId) || a.start - b.start)
    
    for (const period of sortedPeriods) {
        const custId = period.customerId
        if (!storage.has(custId)) { // set it
            storage.set(custId, [period])
        } else {
            // grab the most recent period 
            const customerPeriods = storage.get(custId)!
            const mostRecentPeriod = customerPeriods[customerPeriods.length - 1]
            if (period.start <= mostRecentPeriod.end) {
                mostRecentPeriod.end = Math.max(mostRecentPeriod.end, period.end)
            } else {
                customerPeriods.push(period)
            }
        }
    }

    const res: Period[] = []

    for (const [customerId, calculatedPeriods] of storage) {
         res.push(...calculatedPeriods)
    }

    return res
}



console.log(mergeCoverage(periods))