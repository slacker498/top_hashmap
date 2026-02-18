// Retrieved from previous TOP project implementation of a LinkedList

class Node {
    constructor(value = null, next = null) {
        this.value = value;
        this.next = next;
    }
}

class LinkedList{
    constructor(head = undefined) {
        this.headNode = head;
    }

    /**
     * Adds a new node containing value to the end of the list
     * @param {any} value 
     * @returns null
     */
    append(value) {
        let newNode = new Node(value);
        let prevNode = this.headNode;

        // for an empty list
        if (!prevNode) {
            this.headNode = newNode;
            return;
        }

        // for a filled list
        while (prevNode.next) {
            prevNode = prevNode.next;
        }
        prevNode.next = newNode;
    }

    /**
     * Adds a new node containing value to the start of the list
     * @param {any} value 
     * @returns null
     */
    prepend(value) {
        let newNode = new Node(value);
        newNode.next = this.headNode;
        this.headNode = newNode;
    }

    /**
     * Returns the total number of nodes in the list
     * @returns number
     */
    size() {
        let length = 0;
        let currNode = this.headNode;
        while (currNode) {
            length++;
            currNode = currNode.next;
        }
        return length;
    }

    head() {
        return (this.headNode)? this.headNode.value: undefined;
    }

    tail() {
        let tail = this.headNode;
        if (!tail) return undefined;
        while (tail.next) {
            tail = tail.next;
        }
        return tail.value;
    }

    at(index) {
        let currNode = this.headNode;
        for (let i = 0; i <= index; i++) {
            if (!currNode) return undefined;
            if (i !== index) currNode = currNode.next;
        }
        return currNode.value;
    }

    pop() {
        let poppedHead = this.headNode;
        this.headNode = (this.headNode)? this.headNode.next: null;
        return poppedHead || undefined;
    }

    contains(value) {
        let currNode = this.headNode;
        let valueIsPresent = false;
        while (currNode) {
            if (currNode.value === value) {
                valueIsPresent = true;
                break;
            }
            currNode = currNode.next;
        }
        return valueIsPresent;
    }

    findIndex(value) {
        let currNode = this.headNode;
        let index = -1;
        let currentIndex = 0;
        while (currNode) {
            if (currNode.value === value) {
                index = currentIndex;
                break;
            }
            currNode = currNode.next;
            currentIndex++;
        }
        return index;
    }

    toString() {
        if (!this.headNode) return "";
        let str = "";

        let currNode = this.headNode;
        while (currNode) {
            str += `( ${currNode.value.toString()} ) -> `;
            currNode = currNode.next;
        }

        str += "null"
        return str;
    }

    insertAt(index, ...values) {
        if (index < 0 || index > this.size()) throw new RangeError("Index is out of bounds");

        let currNode = this.headNode;
        for (let i = 0; i < index - 1; i++) {
            if (!currNode) return undefined;
            if (i !== index) currNode = currNode.next;
        }
        let prevNode = currNode;

        let afterNode = prevNode.next;
        for (let value of values) {
            let newNode = new Node(value);
            newNode.next = afterNode;
            prevNode.next = newNode;

            // reset for next iteration
            prevNode = newNode;
        }
    }

    removeAt(index) {
        if (index < 0 || index >= this.size()) throw new RangeError("Index is out of bounds");

        let currNode = this.headNode;
        for (let i = 0; i < index - 1; i++) {
            if (!currNode) return undefined;
            if (i !== index) currNode = currNode.next;
        }
        let prevNode = currNode;

        prevNode.next = prevNode.next.next;
    }

}

export {Node, LinkedList}