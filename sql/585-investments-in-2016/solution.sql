-- 585. Investments in 2016
-- https://leetcode.com/problems/investments-in-2016/
--
-- Table:
--   Insurance(pid PK, tiv_2015, tiv_2016, lat, lon)
--
-- Return a single column `tiv_2016`: the sum of tiv_2016 for all policyholders who:
--   1) have the same tiv_2015 value as one or more other policyholders, and
--   2) are not located in the same city as any other policyholder
--      (i.e., the (lat, lon) pair is unique).
--
-- Round tiv_2016 to two decimal places.
--
-- Write your solution below.

WITH accepted AS (
    SELECT
        tiv_2016,
        COUNT(*) OVER (PARTITION BY tiv_2015) as tiv_2015_total,
        COUNT(*) OVER (PARTITION BY lat, lon) as lat_lon_total
    FROM Insurance
)

SELECT
    ROUND(SUM(tiv_2016), 2) as tiv_2016
FROM accepted
WHERE tiv_2015_total>1 AND lat_lon_total=1
