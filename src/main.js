export function HashMap() {
  const loadFactor = 0.8;
  let capacity = 16;

  let buckets = new Array(capacity).fill(null).map(() => []);
  let size = 0;

  function hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      // modulo on each iteration to keep number manageable
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  }

  function set(key, value) {
    const index = hash(key);
    const bucket = buckets[index];

    // check if key already exists
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value; // overwrite
        return;
      }
    }

    // if not found, insert new key / value
    bucket.push([key, value]);
    size++;

    // resize if load factor exceeded
    if (size / capacity > loadFactor) {
      resize();
    }
  }

  function get(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        return bucket[i][1]; 
      }
    }

    return null;
  }

  function has(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        return true;
      }
    }

    return false;
  }

  function remove(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        size--;
        return true;
      }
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
    const allKeys = [];

    for (let bucket of buckets) {
      for (let [key, value] of bucket) {
        allKeys.push(key);
      }
    }

    return allKeys;
  }

  function values() {
    const allValues = [];

    for (let bucket of buckets) {
      for (let [key, value] of bucket) {
        allValues.push(value);
      }
    }

    return allValues;
  }

  function entries() {
    const allEntries = [];

    for (let bucket of buckets) {
      for (let [key, value] of bucket) {
        allEntries.push([key, value]);
      }
    }

    return allEntries;
  }

    function resize() {
    const oldBuckets = buckets;
    capacity = capacity * 2; // double capacity
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0; // will re-add all entries, so reset

    // re-add all old entries
    for (let bucket of oldBuckets) {
      for (let [key, value] of bucket) {
        set(key, value);
      }
    }
  }

  function getCapacity() {
    return capacity;
  }

  return { set, get, has, remove, length, clear, keys, values, entries, getCapacity };
}