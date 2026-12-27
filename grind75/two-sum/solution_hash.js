// https://leetcode.com/problems/two-sum/

/**
 * решение через хэш
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const hash = {};
    let left = 0;
    let right = 0;
    for(let i = 0; i < nums.length; i++) {
        const rest = target - nums[i];
        if (hash[rest] !== undefined) {
            left = hash[rest];
            right = i;
            break;
        }
        hash[nums[i]] = i;
    }
    return [left, right];
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args);
    console.log('RESULT:', fn(...args));
    console.log('=====================');
}

console.log([2,7,11,15].map((v, k) => [v, k]));

(run(twoSum, [2,7,11,15], 9));
(run(twoSum, [3,2,4], 6));
(run(twoSum, [3,3], 6));

