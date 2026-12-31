var isUgly = function(n) {
    let result = n;
    const dividers = [2, 3, 5];
    
    if (n === 0) {
        return false;
    }
    
    function checkDivider(result) {
        for(let div of dividers) {  
            if (result % div === 0) {
                return result / div;
            }
        }
        return false;
    }
    
    while (result !== 1 && result !== false) {
        result = checkDivider(result);
    }
    
    return result === 1;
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

(run(isUgly, true, 6));
(run(isUgly, true, 1));
(run(isUgly, false, 14));