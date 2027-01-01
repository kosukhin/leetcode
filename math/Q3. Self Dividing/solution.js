/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var selfDividingNumbers = function(left, right) {
    const result = [];
    for (let i = left; i <= right; i++) {
        const divs = divisors(i);
        let isSelfDivisible = true;
        for(let div of divs) {
            if (i % div !== 0) {
                isSelfDivisible = false;
            }
        }
        
        if (isSelfDivisible) {
            result.push(i);
        }
    }
    return result;
};

function divisors(n) {
    const digits = [];
    let rest = n;
    while (rest >= 1) {
        const digit = rest % 10;
        digits.push(digit);
        rest = (rest - digit) / 10;
    }
    return digits;
}

function run(fn, expected, ...args) {
    const result = fn(...args);
    console.log('=====================');
    console.log('ARGS: ', ...args);
    console.log('EXPECTED: ', expected)
    console.log('RESULT:', result);
    console.log('MARK: ', JSON.stringify(result) === JSON.stringify(expected) ? 'Correct' : 'Wrong');
    console.log('=====================');
}

(run(selfDividingNumbers, [1,2,3,4,5,6,7,8,9,11,12,15,22], 1, 22));
(run(selfDividingNumbers, [48,55,66,77], 47, 85));
