class Node{
    constructor(value){
      this.value = value;
      this.next = null
    }
}

class linkedList {
    constructor(){
    this.head = null;
    this.tail = null;
    this.length = 0;
    }

    append(value) {
        const newNode = new Node(value);

        // if the linked list is empty
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode;
        }else{
            // if the linked list is not empty
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length ++ ;
    }

    prepend(value) {
        const newNode = new Node(value)

        // if the linked is empty
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode;
        }else{
            newNode.next = this.head;
            this.head = newNode
        }
        this.length ++ ;
    }

    insert(index, value) {
        if(index < 0 || index > this.length){
            console.error("index out of bound");
            return undefined
        }
        if(index === 0){
            return this.prepend(value)
        }
        if(index === this.length){
            return this.append(value)
        }
        // if the insert is in the middle
        const leadingNode = this._traverseToIndex(index - 1)
        const holdingNode = leadingNode.next;
        const newNode = new Node(value);
        leadingNode.next = newNode;
        newNode.next = holdingNode;
        this.length++;
    }

    remove(index) {
         if(index === 0){
            const removeItem = this.head.value;
            this.head = this.head.next;

            if(this.length === 1){
                this.tail = null
            }
            this.length--;
            return removeItem
         }

         const leadingNode = this._traverseToIndex(index -1);
         const nodeRemove = leadingNode.next;
         leadingNode.next = nodeRemove.next;

         if(leadingNode.next === null){
            this.tail = leadingNode;
         }
         return nodeRemove.value;
     }


    _traverseToIndex(index){
        let count = 0;
        let currentNode = this.head;

        while(count !== index){
            currentNode = currentNode.next;
            count++
        }
        return currentNode;
    }

    print() {
        const arr = []
        let currentNode = this.head;
        while(currentNode !== null){
            arr.push(currentNode.value);
            currentNode = currentNode.next;
        }
        console.log(arr.join(" -> ", " --> null "));
        
    }
}

const linkedList1 = new linkedList();
linkedList1.append("A")
// linkedList1.append("B")
// linkedList1.append("C")
// linkedList1.append("D")

linkedList1.print()
linkedList1.remove(0)
// linkedList1.remove(2)
// linkedList1.remove(1)

linkedList1.print()