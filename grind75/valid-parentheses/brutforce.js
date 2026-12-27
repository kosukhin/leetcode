// https://leetcode.com/problems/valid-parentheses/

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const chars = s.split('');
    let i = 0;
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}',
    }
    while (i < chars.length) {
        const current = chars[i];
        const next = chars[i+1];
        const isMatched = next !== undefined && next === pairs[current];
        if (isMatched) {
            chars.splice(i, 2);
            i = 0;
            continue;
        }
        i += 1;
    }
    return chars.length === 0;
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