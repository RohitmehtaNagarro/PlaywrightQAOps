//Promise example in typescript
// const myTestPromise = new Promise((resolve, reject) => {
//     if(true){
//         resolve("Promise Resolved");
//     }else{
//         reject("Promise Rejected");
//     }   
// });

// myTestPromise.then((message) => {
//     console.log(message);
// }).catch((error) => {
//     console.log(error);
// })




// Promise.all exmaple
// const promise1 = new Promise((resolve) => {
//     setTimeout(() => resolve("Promise 1 resolved"), 3000);
// });

// const promise2 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Promise 2 resolved");
//     }, 1000);
// });

// Promise.all([promise1, promise2]).then((messages) => {
//     console.log(messages);
// }).catch((error) => {
//     console.log(error);
// })

// Promise.race([promise1, promise2]).then((message) => {
//     console.log(message);
// }).catch((error) => {
//     console.log(error);
// })  




// Callback example in TypeScript
function fetchData(name: string){
    console.log(`Fetching data for ${name}...`);
}

function processData(callback: (name: string) => void){
    callback("Rohit");
}

processData(fetchData);



//Class Example in TypeScript
// class Person { 
//     name: string;
//     age?: number;

//     constructor(name: string, age?: number){
//         this.name = name;
//         this.age = age;
//     }

//     displayInfo(): void{
//         console.log(`Name: ${this.name}, Age: ${this.age}`);
//     }   

// }

// const person1 = new Person("Rohit", 30);
// person1.displayInfo();
// const person2 = new Person("Mehta");
// person2.displayInfo();

