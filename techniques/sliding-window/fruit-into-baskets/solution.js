// Sliding window

/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function(fruits) {
    let maxLen = 0;
    let start = 0;
    let fruitCounts = new Map();

    for(let end = 0; end < fruits.length; end++) {
        fruitCounts.set(fruits[end], (fruitCounts.get(fruits[end]) ?? 0) + 1);

        if (fruitCounts.size > 2) {
            fruitCounts.set(fruits[start], (fruitCounts.get(fruits[start]) ?? 0) - 1);
            if (fruitCounts.get(fruits[start]) === 0) {
                fruitCounts.delete(fruits[start]);
            }
            start += 1;
        }

        maxLen = Math.max(maxLen, end - start + 1);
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
