/**
 * https://leetcode.com/problems/longest-consecutive-sequence/description/?envType=problem-list-v2&envId=union-find
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    const parent = {};
    const sizes = {};
    
    for(let v of nums) {
        parent[v] = v;
        sizes[v] = 1;
    }
    
    function find(v, initial) {
        if (v === parent[v]) {
            return v;
        }
        // Оптимизация
        parent[v] = find(parent[v], initial);
        return parent[v];
    }
    
    function union(a, b) {
        let leaderA = find(a, a);
        let leaderB = find(b, b);
        if (leaderA !== leaderB) {
            if (sizes[leaderA] < sizes[leaderB]) {
                [leaderA, leaderB] = [leaderB, leaderA];
            }
            parent[leaderB] = leaderA;
            sizes[leaderA] += sizes[leaderB]; 
        }
    }
    
    for(let v of nums) {
        if (parent[v+1] !== undefined) {
            union(v, v+1);
        }
    }
    
    return Math.max(0, ...Object.values(sizes));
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

(run(longestConsecutive, 4, [100,4,200,1,3,2]));
(run(longestConsecutive, 9, [0,3,7,2,5,8,4,6,0,1]));
(run(longestConsecutive, 3, [1,0,1,2]));
(run(longestConsecutive, 0, []));