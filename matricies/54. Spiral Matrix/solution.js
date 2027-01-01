/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    const result = [];
    while(matrix.length) {
        const topRow = matrix.shift();
        result.push(...topRow);
        if (matrix.length && matrix[0].length) {
            for (let row of matrix) {
                result.push(row.pop());
            }
        }
        if (matrix.length && matrix[0].length) {
            const bottomRow = matrix.pop();
            bottomRow.reverse();
            result.push(...bottomRow);
        }
        if (matrix.length && matrix[0].length) {
            for (let row of matrix.toReversed()) {
                result.push(row.shift());
            }
        }
    }
    return result;
};

function run(fn, expected, ...args) {
    const result = fn(...args);
    console.log('=====================');
    console.log('ARGS: ', ...args.map(JSON.stringify));
    console.log('EXPECTED: ', expected)
    console.log('RESULT:', result);
    console.log('MARK: ', JSON.stringify(result) === JSON.stringify(expected) ? '✅ Correct' : '❌ Wrong');
    console.log('=====================');
}

(run(
    spiralOrder,
    [1,2,3,6,9,8,7,4,5], 
    [[1,2,3],[4,5,6],[7,8,9]]
));
(run(
    spiralOrder, 
    [1,2,3,4,8,12,11,10,9,5,6,7], 
    [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
));
(run(
    spiralOrder, 
    [1,2,3,4,8,12,16,20,24,23,22,21,17,13,9,5,6,7,11,15,19,18,14,10], 
    [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10,11,12],
        [13,14,15,16],
        [17,18,19,20],
        [21,22,23,24]
    ]
));
(run(
    spiralOrder, 
    [7,9,6], 
    [[7],[9],[6]]
));