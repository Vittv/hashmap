# The Odin Project - Full Stack JavaScript

## #10 Project: HashMap

A project to practice implementing hash maps and hash sets in JavaScript. Hash maps are fundamental data structures for key-value storage, offering fast insertion, deletion, and lookup operations. Hash sets are similar but only store unique keys without associated values. Working through this project strengthens understanding of hashing, collisions, dynamic resizing, and algorithmic efficiency.

## Hash Maps vs Hash Sets

| Aspect | Hash Map | Hash Set |
|--------|----------|----------|
| **Storage** | Key-value pairs | Keys only |
| **Uniqueness** | Keys must be unique | All keys are unique |
| **Access Time** | O(1) average | O(1) average |
| **Insertion/Deletion** | O(1) average | O(1) average |
| **Use Cases** | Storing associated data | Checking existence of items, unique collections |

## Features Implemented

- Hashing function for string keys  
- Collision handling with buckets (arrays)  
- `set(key, value)` / `add(key)` for insertion  
- `get(key)` and `has(key)` for lookup  
- `remove(key)` for deletion  
- `length()` to get the number of stored items  
- `keys()`, `values()`, and `entries()` (for Hash Map)  
- Dynamic resizing when load factor exceeds threshold  
- `clear()` to remove all items while keeping capacity  

## Testing

### Prerequisites
- Node.js installed on your system  
- Basic understanding of JavaScript  

### Installation
1. Clone or download this repository  
2. Navigate to the project directory  

### Running the code

**Hash Map Tests (comprehensive):**
```bash
node test.js
```

**Hash Set Tests (comprehensive):**
```bash
node extratest.js
```
## Example Usage

```javascript
// make a new example.js file inside src

import { HashMap } from "./main.js";
import { HashSet } from "./extra/extra.js";

// using HashMap
const map = HashMap();
map.set("apple", "red");
map.set("banana", "yellow");

console.log(map.get("apple")); // "red"
console.log(map.has("banana")); // true
console.log(map.length());      // 2
console.log(map.keys());        // ["apple", "banana"]
console.log(map.values());      // ["red", "yellow"]

map.remove("apple");
console.log(map.get("apple"));  // null

map.clear();
console.log(map.length());      // 0

// using HashSet
const set = HashSet();
set.add("apple");
set.add("banana");
set.add("apple"); // duplicate, ignored

console.log(set.has("apple"));  // true
console.log(set.has("carrot")); // false
console.log(set.length());      // 2

set.remove("banana");
console.log(set.keys());        // ["apple"]
```