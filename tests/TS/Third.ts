








//Generic Interface, methods, class


//Tuples example in tyupescript
// let myTuple: [string, number, boolean];
// myTuple = ["Hello", 42, true];   
// console.log(myTuple[0]); // Output: Hello
// console.log(myTuple[1]); // Output: 42
// console.log(myTuple[2]); // Output: true 


// Generic method example in TypeScript 
// function identity<T>(arg: T): T {
//     return arg;
// }
// console.log(identity<string>("Hello")); // Output: Hello
// console.log(identity<number>(42)); // Output: 42



//Generic interface example in TypeScript
// interface KeyValuePair<K, V> {
//     key: K;
//     value: V;
// }

// class KeyValueStore<K, V> implements KeyValuePair<K, V> {
//     key: K;
//     value: V;

//     constructor(key: K, value: V) {
//         this.key = key;
//         this.value = value;
//     }
// }    
// const store = new KeyValueStore<string, number>("age", 30);
// console.log(store.key); // Output: age
// console.log(store.value); // Output: 30  
// const store2 = new KeyValueStore<string, string>("name", "Rohit");
// console.log(store2.key);
// console.log(store2.value);

