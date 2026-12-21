-- 262. Trips and Users — alternative solution using window functions.
-- https://leetcode.com/problems/trips-and-users/
--
-- Goal: same result as solution.sql (Day, Cancellation Rate),
-- but compute per-day totals with window functions instead of GROUP BY.
--
-- Window function idea:
--   COUNT(*) OVER (PARTITION BY request_at)
--   SUM(...) OVER (PARTITION BY request_at)
-- compute an aggregate for each row over its "partition" (here: same day),
-- WITHOUT collapsing rows the way GROUP BY does.
--
-- Write your experiments and the final query below.

WITH stats AS (
    SELECT
        t.request_at,
        t.status,
        COUNT(*) OVER (PARTITION BY t.request_at) AS day_total,
        SUM(CASE WHEN (t.status <> 'completed') THEN 1 ELSE 0 END) OVER (PARTITION BY t.request_at) as cancelled_per_day
    FROM Trips t
    JOIN Users c ON c.users_id=t.client_id
    JOIN Users d ON d.users_id=t.driver_id
    WHERE c.banned <> 'Yes' AND d.banned <> 'Yes' AND t.request_at >= '2013-10-01' AND t.request_at <= '2013-10-03'
)

SELECT DISTINCT
    request_at as Day,
    ROUND(cancelled_per_day / day_total, 2) as `Cancellation Rate`
FROM stats
