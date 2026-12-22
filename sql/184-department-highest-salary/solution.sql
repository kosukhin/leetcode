-- 184. Department Highest Salary
-- https://leetcode.com/problems/department-highest-salary/
--
-- Tables:
--   Department(id PK, name)
--   Employee(id PK, name, salary, departmentId)
--
-- Return columns: Department, Employee, Salary — employees with the highest
-- salary in each department.
--
-- Write your solution below.
WITH employee_with_max_salaries AS (
    SELECT
        name,
        departmentId,
        salary,
        MAX(salary) OVER (PARTITION BY departmentId) as max_salary
    FROM Employee
)

SELECT
    d.name as Department,
    e.name as Employee,
    e.salary as Salary
FROM employee_with_max_salaries e
JOIN Department d ON d.id=e.departmentId
WHERE salary=max_salary
