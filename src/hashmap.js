import { Node, LinkedList } from "./linkedlist.js";

class Bucket {
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}

class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.array = new Array(this.capacity);
    }

    hash(key) { // Key can only be a string
        if (typeof key !== "string") throw TypeError("Invalid key type. Key can only be of type 'string'!")

        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }

    set(key, value) {
        let bucketHead = this.array[this.hash(key)];
        if (!bucketHead) {
            const head = new LinkedList();
            head.append(new Node(new Bucket(key, value)));
            this.array[this.hash(key)] = head;
        } else {
            for (let i = 0; i < bucketHead.size(); i++) {
                const bucket = bucketHead.at(i).value;
                if (bucket.key == key) {
                    bucket.value = value;
                    break;
                }
                if (i == bucketHead.size() - 1) {
                    bucketHead.append(new Node(new Bucket(key, value)));
                    break;
                }
            }
        }

        // control bucket growth
        if (this.keys().length > this.loadFactor * this.capacity) {
            this.capacity = 2 * this.capacity;
            let newArray = new Array(this.capacity);

            // let oldArr = this.array.splice();

            for (let el of this.array) {
                // if (linkedList) {
                //     let curr = linkedList.headNode;
                //     while (curr) {
                //         let bucket = curr.value;
                //         this.set(bucket.key, bucket.value)
                //         curr = curr.next;
                //     }
                // }

                if (el) {
                    const key = el.head().value.key;
                    newArray[this.hash(key)] = el;
                }
            }

            this.array = newArray;
            
        }
    }

    get(key) {
        if ( !this.array[this.hash(key)] ) return null;

        let bucketHead = this.array[this.hash(key)];

        for (let i = 0; i < bucketHead.size(); i++) {
            const bucket = bucketHead.at(i).value;
            if (bucket.key == key) {
                return bucket.value;
            }
        }

        return null;
    }

    has(key) {
        if ( !this.array[this.hash(key)] ) return false;

        let bucketHead = this.array[this.hash(key)];

        for (let i = 0; i < bucketHead.size(); i++) {
            const bucket = bucketHead.at(i).value;
            if (bucket.key == key) {
                return true;
            }
        }

        return false;
    }

    remove(key) {
        if (this.has(key)) {
            let bucketHead = this.array[this.hash(key)];

            let currNode = bucketHead.head();
            if (currNode.key = key) {
                bucketHead.pop();
                return true;
            }

            let prevNode = bucketHead.head();
            currNode = bucketHead.head().next;
            let afterNode = currNode.next;
            
            while (currNode) {
                let bucket = currNode.value;
                if (bucket.key == key) {
                    prevNode.next = afterNode;
                    break;
                }
            }
            return true;
        }

        return false;
    }

    length() {
        let size = 0;
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i]) size += this.array[i].size();
        }
        return size;
    }

    clear() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.array = new Array(this.capacity);
    }

    keys() {
        let keys = [];
        for (let i = 0; i < this.array.length; i++) {
            const linkedList = this.array[i];
            if (linkedList) {
                let curr = linkedList.headNode;
                while (curr) {
                    keys.push(curr.value.value.key);
                    curr = curr.next;
                }
            }
        }
        return keys;
    }

    values() {
        let values = [];
        for (let i = 0; i < this.array.length; i++) {
            const linkedList = this.array[i];
            if (linkedList) {
                let curr = linkedList.headNode;
                while (curr) {
                    values.push(curr.value.value.value);
                    curr = curr.next;
                }
            }
        }
        return values;
    }

    entries() {
        let entries = [];
        for (let i = 0; i < this.array.length; i++) {
            const linkedList = this.array[i];
            if (linkedList) {
                let curr = linkedList.headNode;
                while (curr) {
                    const bucket = curr.value.value;
                    entries.push([bucket.key, bucket.value]);
                    curr = curr.next;
                }
            }
        }
        return entries;
    }
}

export {HashMap};