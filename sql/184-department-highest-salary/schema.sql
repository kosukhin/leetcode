-- 184. Department Highest Salary — schema and sample data for local testing.

DROP TABLE IF EXISTS Employee;
DROP TABLE IF EXISTS Department;

CREATE TABLE Department (
    id   INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE Employee (
    id           INT PRIMARY KEY,
    name         VARCHAR(255) NOT NULL,
    salary       INT NOT NULL,
    departmentId INT NOT NULL
);

INSERT INTO Department (id, name) VALUES
    (1, 'IT'),
    (2, 'Sales');

INSERT INTO Employee (id, name, salary, departmentId) VALUES
    (1, 'Joe', 70000, 1),
    (2, 'Henry', 80000, 2),
    (3, 'Sam', 60000, 2),
    (4, 'Max', 90000, 1);
