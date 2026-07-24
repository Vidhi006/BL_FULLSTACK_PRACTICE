// Q4 
const arr = [1, 2, 3, 4, 5];
function reduceOperation(arr, operation){
    if(operation ==="sum"){
        return arr.reduce((result, current) => result + current, 1);
    }
    else if(operation ==="product"){
        return arr.reduce((result, current) => result * current, 1);
    }
    else if(operation ==="max"){
        return arr.reduce((result, current) => {
            if(current > result){
                return current;
            }
            return result;
        },arr[0]);
    }
    else {
        return "Invalid operation";
    }
}
console.log(reduceOperation(arr, "sum")); // Output: 16
console.log(reduceOperation(arr, "product")); // Output: 120
console.log(reduceOperation(arr, "max")); // Output: 5