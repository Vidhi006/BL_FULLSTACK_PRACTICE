//Q5
const users=[
    { id: 1, name: "Alice", role: "admin" }, 
    { id: 2, name: "Bob", role: "user" },
    { id: 3, name: "Charlie", role: "admin" }, 
    { id: 4, name: "David", role: "user" }
];
const groupUsers = users.reduce((result,current)=>{
    if(!result[current.role]){
        result[current.role]=[];
    }
    result[current.role].push(current)({
        id: current.id,
        name: current.name
    })
    return result;
},{});
console.log(groupUsers);
