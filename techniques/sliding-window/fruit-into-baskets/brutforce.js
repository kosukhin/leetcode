/**
 * Ограничения
 * - у меня 2 корзины и в 1 может быть только 1 тип фруктов
 * - начать можно с любого дерева не обязательно с первого.
 * нужно вернуть длину массива послледовательных деревьев 2х типов
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function(fruits) {
    let maxLen = 0;
    for(let i = 0; i < fruits.length; i++) {
        for(let j = i; j < fruits.length; j++) {
            const set = new Set(fruits.slice(i, j + 1));
            if (set.size <= 2) {
                maxLen = Math.max(maxLen, i - j + 1);
            } else {
                break;
            }
        }
    }
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args);
    console.log('RESULT:', fn(...args));
    console.log('=====================');
}

(run(totalFruit, [1,2,1]));
(run(totalFruit, [0,1,2,2]));
(run(totalFruit, [1,2,3,2,2]));