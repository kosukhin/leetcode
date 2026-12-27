/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    let result = null;
    let lastPointer = null;
    let p1 = list1;
    let p2 = list2;
    let CHOOSE_POINTER = {
        ONE: 1,
        TWO: 2,
    };
    const incrementPointer = (choose) => {
        if (choose === CHOOSE_POINTER.ONE) {
            p1 = p1?.next;
        } else {
            p2 = p2?.next;
        }
    }
    const pointerNode = (choose) => {
        if (choose === CHOOSE_POINTER.ONE) {
            return p1;
        } else {
            return p2;
        }
    }
    while (p1 || p2) {
        const v1 = p1?.val;
        const v2 = p2?.val;
        let choose = null;
        if (v1 === undefined || v2 === undefined) {
            choose = v1 === undefined ? CHOOSE_POINTER.TWO : CHOOSE_POINTER.ONE;
        } else {
            choose = v1 < v2 ? CHOOSE_POINTER.ONE : CHOOSE_POINTER.TWO;
        }
        const nextNode = pointerNode(choose);
        if (!result) {
            result = nextNode;
            lastPointer = result;
        } else if(lastPointer) {
            lastPointer.next = nextNode;
            lastPointer = nextNode;
        }
        incrementPointer(choose);
    }
    return result;
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args.map(renderList));
    console.log('RESULT:', renderList(fn(...args)));
    console.log('=====================');
}

function ListNode(val, next) {
    this.val = (val===undefined ? 0 : val)
    this.next = (next===undefined ? null : next)
}

function renderList(head) {
    let pointer = head;
    let result = '';
    while (pointer) {
        result += ' => ' + pointer.val;
        pointer = pointer.next;
    }
    return result;
}

function arrayToList(arr) {
    if (!arr.length) {
        return undefined;
    }
    const listArr = arr.map(v => new ListNode(v));
    listArr.forEach((_, index) => {
        if (listArr[index + 1]) {
            listArr[index].next = listArr[index + 1];
        }
    });
    return listArr[0];
}

run(mergeTwoLists, arrayToList([1,2,4]), arrayToList([1,3,4]));
run(mergeTwoLists, arrayToList([]), arrayToList([]));
run(mergeTwoLists, arrayToList([]), arrayToList([0]));