-- 178. Rank Scores
-- https://leetcode.com/problems/rank-scores/
--
-- Tables:
--   Scores(id PK, score)
--
-- Rank the scores:
--   - the highest score gets rank 1
--   - equal scores get the same rank
--   - after a tie, the next rank is consecutive (no gaps)
--   - return the result ordered by score in descending order
--
-- Return columns: score, rank
--
-- Write your solution below.
SELECT
    score,
    DENSE_RANK() OVER (ORDER BY score DESC) as `rank`
from Scores
ORDER BY score DESC
