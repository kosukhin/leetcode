-- 585. Investments in 2016 — schema and sample data for local testing.

DROP TABLE IF EXISTS Insurance;

CREATE TABLE Insurance (
    pid      INT PRIMARY KEY,
    tiv_2015 FLOAT NOT NULL,
    tiv_2016 FLOAT NOT NULL,
    lat      FLOAT NOT NULL,
    lon      FLOAT NOT NULL
);

INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES
    (1, 10, 5,  10, 10),
    (2, 20, 20, 20, 20),
    (3, 10, 30, 20, 20),
    (4, 10, 40, 40, 40);

-- Expected result: 45.00
