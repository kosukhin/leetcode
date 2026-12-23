-- 1070. Product Sales Analysis III
-- https://leetcode.com/problems/product-sales-analysis-iii/
--
-- Tables:
--   Sales(sale_id, product_id, year, quantity, price), PK (sale_id, year)
--
-- Return columns: product_id, first_year, quantity, price — the sale
-- (quantity and price) in the first year each product was sold.
--
-- Write your solution below.
WITH min_year_sales AS (
    SELECT
        product_id,
        year,
        MIN(year) OVER(PARTITION BY product_id) as first_year,
        quantity,
        price
    FROM Sales
)

SELECT product_id,
    first_year,
    quantity,
    price
FROM min_year_sales WHERE year=first_year
