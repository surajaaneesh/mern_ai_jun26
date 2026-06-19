//Set
// create empty set and add values
const newSet = new Set();

newSet.add(100);
newSet.add(10);
newSet.add(100);
newSet.add(111);
newSet.add(103);
//console.log(newSet)

// remove  duplicates
const marks = [90,67,78,90,89,98];
const uniqueMarks = [...new Set(marks)]
console.log(uniqueMarks)
//has
// remove  duplicates
const hasData = new Set([90,67,78,90,89,98]);
console.log(hasData.has(67))
console.log(hasData.has(1587))
//delete
const deleteData = new Set([90,67,78,90,89,98]);
console.log(deleteData.delete(67))
console.log(deleteData)
//size  
/*************** */

//iteration over the set

const loopSet = new Set([900,670,708,900,809,908]);
for(let n of loopSet)
{
    console.log(n)
}
