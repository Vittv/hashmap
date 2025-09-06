export function HashSet() {
  const loadFactor = 0.8;
  let capacity = 16;
  let buckets = new Array(capacity).fill(null).map(() => []);
  let size = 0;

  function hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }
    return hashCode;
  }

  function add(key) {
    const index = hash(key);
    const bucket = buckets[index];

    if (!bucket.includes(key)) {
      bucket.push(key);
      size++;
      if (size / capacity > loadFactor) {
        resize();
      }
    }
  }

  function has(key) {
    const index = hash(key);
    const bucket = buckets[index];
    return bucket.includes(key);
  }

  function remove(key) {
    const index = hash(key);
    const bucket = buckets[index];
    const i = bucket.indexOf(key);
    if (i !== -1) {
      bucket.splice(i, 1);
      size--;
      return true;
    }
    return false;
  }

  function length() {
    return size;
  }

  function clear() {
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;
  }

  function keys() {
    // for HashSet, keys() returns all stored elements
    const allKeys = [];
    for (let bucket of buckets) {
      allKeys.push(...bucket);
    }
    return allKeys;
  }

  function resize() {
    const oldBuckets = buckets;
    capacity = capacity * 2;
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;
    for (let bucket of oldBuckets) {
      for (let key of bucket) {
        add(key);
      }
    }
  }

  function getCapacity() {
    return capacity;
  }

  return { add, has, remove, length, clear, keys, getCapacity };
}
