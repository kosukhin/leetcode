-- 180. Consecutive Numbers
-- https://leetcode.com/problems/consecutive-numbers/
--
-- Tables:
--   Logs(id PK, num)
--
-- Find all numbers that appear at least three times consecutively.
-- Return the result as a single column `ConsecutiveNums` (distinct values).
--
-- Write your solution below.
WITH logs_seq AS (
    SELECT
        (LAG(num) OVER (ORDER BY id)) as prev,
        num as current,
        (LEAD(num) OVER (ORDER BY id)) as next
    FROM Logs
)

SELECT DISTINCT current as ConsecutiveNums
FROM logs_seq
WHERE prev=current AND current=next
