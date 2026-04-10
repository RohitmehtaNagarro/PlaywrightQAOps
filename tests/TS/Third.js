"use strict";
//Generic Interface, methods, class
class KeyValueStore {
    key;
    value;
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}
const store = new KeyValueStore("age", 30);
console.log(store.key); // Output: age
console.log(store.value); // Output: 30  
const store2 = new KeyValueStore("name", "Rohit");
console.log(store2.key);
console.log(store2.value);
