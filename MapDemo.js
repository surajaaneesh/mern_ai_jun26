//Map
const employees = new  Map();
employees.set("name","Rahul")
employees.set("phone",100)
employees.set("dept","HR")
//console.log(employees)
// access Map values

//console.log(employees.get("name"))
// has => check if the key exists
// delete => delete entry

//Multiple entries
employees.set(103,{
    name:"Anita",
    phone:123,
    dept:"Micro"

});

employees.set(102,{
    name:"Nilam",
    phone:124,
    dept:"Cloud"

})
employees.set(101,{
    name:"Nithilan",
    phone:124,
    dept:"Cloud"

})

console.log(employees.has(101))
console.log(employees)