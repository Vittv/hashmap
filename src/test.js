import { HashMap } from "./main.js";

console.log("=== HASH MAP TESTS ===");

const test = HashMap();

// 1. initial entries
console.log("\n1. Testing initial set():");
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
console.log("Entries after initial set:", test.entries());

// 2. overwrite some keys
console.log("\n2. Testing overwrite set():");
test.set("hat", "verde");
test.set("dog", "dark brown");
console.log("Get hat:", test.get("hat")); // verde
console.log("Get dog:", test.get("dog")); // dark brown

// 3. force resize
console.log("\n3. Testing resize:");
test.set("moon", "silver");
test.set("sun", "yellow");
console.log("Current capacity:", test.getCapacity());
console.log("Entries after adding more elements:", test.entries());

// 4. test get()
console.log("\n4. Testing get():");
console.log("Get moon:", test.get("moon")); // silver

// 5. test has()
console.log("\n5. Testing has():");
console.log("Has apple:", test.has("apple")); // true
console.log("Has unicorn:", test.has("unicorn")); // false

// 6. test remove()
console.log("\n6. Testing remove():");
console.log("Remove carrot:", test.remove("carrot")); // true
console.log("Remove carrot again:", test.remove("carrot")); // false
console.log("Entries after removal:", test.entries());

// 7. test length()
console.log("\n7. Testing length():");
console.log("Current length:", test.length());

// 8. test keys(), values(), entries()
console.log("\n8. Testing keys(), values(), entries():");
console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());

// 9. test clear()
console.log("\n9. Testing clear():");
test.clear();
console.log("Length after clear:", test.length()); // 0
console.log("Keys after clear:", test.keys());
console.log("Capacity after clear:", test.getCapacity());

console.log("\n=== ALL HASH MAP TESTS COMPLETED ===");
