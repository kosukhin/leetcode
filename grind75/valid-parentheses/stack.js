// https://leetcode.com/problems/valid-parentheses/

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const chars = s.split('');
    let i = 0;
    const stack = [];
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}',
    }
    while (i < chars.length) {
        const last = stack.at(-1);
        const isOpenParenthese = pairs[chars[i]] !== undefined;
        if (isOpenParenthese) {
            stack.push(chars[i]);
        } else if (pairs[last] === chars[i]) {
            stack.pop();
        } else {
            stack.push(chars[i]);
        }
        i += 1;
    }
    return stack.length === 0;
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args);
    console.log('RESULT:', fn(...args));
    console.log('=====================');
}

run(isValid, "()");
run(isValid, "()[]{}");
run(isValid, "(]");
run(isValid, "([])");
run(isValid, "([)]");
run(isValid, ")");
run(isValid, "");
run(isValid, "(((");