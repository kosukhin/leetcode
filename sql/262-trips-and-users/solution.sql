-- 262. Trips and Users
-- https://leetcode.com/problems/trips-and-users/
--
-- Tables:
--   Users(users_id PK, banned, role)
--   Trips(id PK, client_id, driver_id, city_id, status, request_at)
--
-- For each day from 2013-10-01 to 2013-10-03, compute the cancellation rate
-- of trips with unbanned clients and unbanned drivers.
-- Cancellation rate = cancelled trips / total trips (rounded to 2 decimals).
--
-- Return columns: Day, Cancellation Rate
--
-- Write your solution below.

select
    t.request_at as Day,
    ROUND(SUM(CASE WHEN (t.status <> 'completed') THEN 1 ELSE 0 END) / COUNT(*), 2) as `Cancellation Rate`
from Trips t
join Users c on c.users_id=t.client_id
join Users d on d.users_id=t.driver_id
where c.banned <> 'Yes' AND d.banned <> 'Yes' AND t.request_at >= '2013-10-01' AND t.request_at <= '2013-10-03'
group by t.request_at
order by t.request_at
