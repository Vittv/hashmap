import { HashSet } from "./extra.js";

console.log("=== HASH SET TESTS ===");

const set = HashSet();

// 1. initial add
console.log("\n1. Testing initial add():");
set.add("apple");
set.add("banana");
set.add("carrot");
set.add("dog");
set.add("elephant");
set.add("frog");
set.add("grape");
set.add("hat");
set.add("ice cream");
set.add("jacket");
set.add("kite");
set.add("lion");
console.log("Keys after initial add:", set.keys());

// 2. overwrite attempts (should do nothing)
console.log("\n2. Testing duplicate add():");
set.add("hat");
set.add("dog");
console.log("Keys after duplicate add:", set.keys());

// 3. force resize
console.log("\n3. Testing resize:");
set.add("moon");
set.add("sun");
console.log("Current capacity:", set.getCapacity());
console.log("Keys after adding more elements:", set.keys());

// 4. test has()
console.log("\n4. Testing has():");
console.log("Has apple:", set.has("apple")); // true
console.log("Has unicorn:", set.has("unicorn")); // false

// 5. test remove()
console.log("\n5. Testing remove():");
console.log("Remove carrot:", set.remove("carrot")); // true
console.log("Remove carrot again:", set.remove("carrot")); // false
console.log("Keys after removal:", set.keys());

// 6. test length()
console.log("\n6. Testing length():");
console.log("Current length:", set.length());

// 7. test clear()
console.log("\n7. Testing clear():");
set.clear();
console.log("Length after clear:", set.length()); // 0
console.log("Keys after clear:", set.keys());
console.log("Capacity after clear:", set.getCapacity());

console.log("\n=== ALL HASH SET TESTS COMPLETED ===");
