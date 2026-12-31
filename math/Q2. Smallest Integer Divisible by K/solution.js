// Sliding window
//  модульная арифметика, а конкретное правило — сравнение (конгруэнтность) по модулю k
//  так работают хеш-функции, контрольные суммы, шифрование (RSA), проверки паролей.
var smallestRepunitDivByK = function(k) {
    const reminders = new Set();
    let counter = 0;
    let reminder = 0;
    for (let i = 0; i < Number.MAX_SAFE_INTEGER; i++) {
        reminder = (reminder * 10 + 1) % k;
        counter += 1;
        if (reminder === 0) {
            return counter;
        }
        if (reminders.has(reminder)) {
            return -1;
        }
        reminders.add(reminder);
    }
    return -1;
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

(run(smallestRepunitDivByK, 1, 1));
(run(smallestRepunitDivByK, -1, 6));
(run(smallestRepunitDivByK, -1, 2));
(run(smallestRepunitDivByK, 3, 3));
