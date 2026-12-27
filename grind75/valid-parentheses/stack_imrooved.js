// https://leetcode.com/problems/valid-parentheses/

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    let i = 0;
    const stack = [];
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}',
    }
    for (ch of s) {
        const last = stack.at(-1);
        const isOpenParenthese = pairs[ch] !== undefined;
        if (isOpenParenthese) {
            stack.push(ch);
        } else if (pairs[last] === ch) {
            stack.pop();
        } else {
            return false;
        }
        i += 1;
    }
    return stack.length === 0;
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args.map(JSON.stringify));
    console.log('RESULT:', JSON.stringify(fn(...args)));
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