// https://leetcode.com/problems/two-sum/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            const currentSum = nums[i] + nums[j];
            if (currentSum === target) {
                return [i, j];
            }
        }
    }
};

function run(fn, ...args) {
    console.log('=====================');
    console.log('RUN: ', ...args);
    console.log('RESULT:', fn(...args));
    console.log('=====================');
}

(run(twoSum, [2,7,11,15], 9));
(run(twoSum, [3,2,4], 6));
(run(twoSum, [3,3], 6));

