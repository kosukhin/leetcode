// https://leetcode.com/problems/two-sum/

/**
 * решение через two pointers, не лучшее
 * потому что придется и память забить и по времени nlogn изза сортировки
 * two pointers было бы выгоднее по памяти если бы массив был
 * заранее отсортирован.
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const pairs = nums.map((v, k) => ({v, k})); // Создаем пары чтобы сохранить оригинальный индекс
    pairs.sort((a, b) => a.v - b.v); // Сортируем пары по значению
    let left = 0;
    let right = nums.length - 1;
    while (left < right) {
        const currentSum = pairs[left].v + pairs[right].v;
        if (currentSum === target) {
            break;
        }
        if (currentSum < target) {
            left += 1;
        } else {
            right -= 1;
        }
    }
    return [pairs[left].k, pairs[right].k];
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

