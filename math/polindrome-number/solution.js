/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if (x<0) {
        return false;
    }
    let rev = 0;
    let reminder = x;
    while (reminder > 0) {
        const digit = reminder % 10;
        rev = rev * 10 + digit;
        reminder = (reminder -  digit) / 10;
    }
    return rev === x;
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

(run(isPalindrome, true, 121));
(run(isPalindrome, false, -121));
(run(isPalindrome, false, 10));
(run(isPalindrome, true, 11));
(run(isPalindrome, true, 12321));