import {HashMap} from "./hashmap.js";

// Create new hashmap instance and set the load factor to be 0.75
const test = new HashMap();

// Populate hashmap to full capacity
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
console.log("Length at full capacity: " + test.length())
console.log("Entries: " + test.entries().toString() + "\n")

// Overwite a few nodes
test.set('carrot', 'indigo')
test.set('dog', 'off-white')
test.set('grape', 'blue')
test.set('ice cream', 'brown')
test.set('kite', 'red')
console.log("Entries: " + test.entries().toString() + "\n")
console.log("Original Capacity: " + test.capacity)

// Trigger hashmap growth
test.set('moon', 'silver')
console.log("Length after growth: " + test.length())
console.log("New Capacity: " + test.capacity)
console.log("Keys: " + test.keys().toString() + "\n")
console.log("Values: " + test.values().toString() + "\n")

// Overwrite after expansion
test.set('moon', 'gold')
console.log("Test has moon: " + test.has('moon'))
console.log(test.get('moon'))
test.remove('moon')
console.log("Test has moon: " + test.has('moon'))

// Clear hashmap
test.clear();
console.log("Entries: " + test.entries().toString() + "\n")
