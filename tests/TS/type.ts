// const temp = 10;
// console.log(typeof temp);


//Named function
function add(a: number, b: number): number{
    return a+b;
}

const result = add(10,20);
console.log(result);


// Anonymous function
const sub = function(a: number, b: number): number{
    return a-b;
}
console.log(sub(20,10));