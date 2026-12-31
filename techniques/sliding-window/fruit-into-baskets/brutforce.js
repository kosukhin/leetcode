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
                maxLen = Math.max(maxLen, j - i + 1);
            } else {
                break;
            }
        }
    }
    return maxLen;
};

function run(fn, expected, ...args) {
    const result = fn(...args);
    console.log('=====================');
    console.log('ARGS: ', ...args);
    console.log('EXPECTED: ', expected)
    console.log('RESULT:', result);
    console.log('MARK: ', result === expected ? 'Correct' : 'Wrong');
    console.log('=====================');
}

(run(totalFruit, 3, [1,2,1]));
(run(totalFruit, 3, [0,1,2,2]));
(run(totalFruit, 4, [1,2,3,2,2]));
