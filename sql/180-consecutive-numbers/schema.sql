-- 180. Consecutive Numbers — schema and sample data for local testing.

DROP TABLE IF EXISTS Logs;

CREATE TABLE Logs (
    id  INT PRIMARY KEY,
    num INT NOT NULL
);

INSERT INTO Logs (id, num) VALUES
    (1, 1),
    (2, 1),
    (3, 1),
    (4, 2),
    (5, 1),
    (6, 2),
    (7, 2);
