-- 601. Human Traffic of Stadium
-- https://leetcode.com/problems/human-traffic-of-stadium/
--
-- Tables:
--   Stadium(id PK, visit_date, people)
--
-- Find all rows with people >= 100 that belong to a run of 3+ consecutive days.
-- Return id, visit_date, people ordered by visit_date.
--
-- Write your solution below.

WITH more_than_hundred AS (
    SELECT
        id,
        visit_date,
        people,
        ((ROW_NUMBER() OVER (ORDER BY id))-id) as diff
    FROM Stadium
    WHERE people >= 100
), more_than_hundred_grouped AS (
    SELECT
        id,
        visit_date,
        people,
        diff,
        (COUNT(*) OVER (PARTITION BY diff)) as group_count
    FROM more_than_hundred
)

SELECT
    id,
    visit_date,
    people
FROM more_than_hundred_grouped
WHERE group_count >= 3
ORDER BY visit_date ASC
