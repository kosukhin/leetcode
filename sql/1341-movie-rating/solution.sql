-- 1341. Movie Rating
-- https://leetcode.com/problems/movie-rating/
--
-- Tables:
--   Movies(movie_id PK, title)
--   Users(user_id PK, name)
--   MovieRating(movie_id, user_id, rating, created_at), PK (movie_id, user_id)
--
-- Return a single column `results` with two rows:
--   1) name of the user who rated the greatest number of movies
--      (tie -> lexicographically smaller name)
--   2) title of the movie with the highest average rating in February 2020
--      (tie -> lexicographically smaller title)
--
-- Write your solution below.

(select
    u.name as results
from Users u
join MovieRating m on u.user_id=m.user_id
group by m.user_id, u.name
order by COUNT(*) desc, u.name
limit 1)
union all
(select
    mo.title
from Movies mo
join MovieRating m on mo.movie_id=m.movie_id
where m.created_at >= '2020-02-01' and m.created_at < '2020-03-01'
group by m.movie_id, mo.title
order by AVG(m.rating) desc, mo.title
limit 1);