# PostgreSQL Practice — Answer Key (with short explanations)

Numbering same hai jaisa question sheet me tha. Har answer ke baad ek line explanation di hai.

---

## Section 1: Basic SELECT, WHERE, ORDER BY, LIMIT/OFFSET

1. `SELECT first_name, salary FROM employees;`
   *Simple column projection.*
2. `SELECT * FROM employees WHERE salary > 70000;`
   *WHERE filters rows before output.*
3. `SELECT * FROM employees WHERE department_id IN (1,2);`
   *IN checks membership in a list.*
4. `SELECT * FROM employees WHERE manager_id IS NULL;`
   *NULL comparisons need IS NULL, not =.*
5. `SELECT * FROM employees WHERE EXTRACT(YEAR FROM hire_date) = 2021;`
   *EXTRACT pulls year part from date.*
6. `SELECT * FROM employees ORDER BY salary DESC;`
   *DESC sorts highest first.*
7. `SELECT * FROM employees ORDER BY salary DESC LIMIT 5;`
   *LIMIT caps row count after sorting.*
8. `SELECT * FROM employees ORDER BY salary DESC LIMIT 5 OFFSET 5;`
   *OFFSET skips first N rows for pagination.*
9. `SELECT * FROM employees WHERE last_name LIKE 'S%';`
   *% matches any trailing characters.*
10. `SELECT * FROM employees WHERE job_title LIKE '%Manager%';`
    *%word% finds substring anywhere.*
11. `SELECT * FROM employees WHERE salary BETWEEN 50000 AND 90000;`
    *BETWEEN is inclusive range check.*
12. `SELECT * FROM customers WHERE country <> 'India';`
    *<> excludes matching rows.*
13. `SELECT * FROM employees WHERE manager_id IS NULL;`
    *Same filter as Q4, just viewed as a row list.*
14. `SELECT * FROM products WHERE price < 1000 AND stock_quantity > 100;`
    *AND requires both conditions true.*
15. `SELECT DISTINCT category FROM products;`
    *DISTINCT removes duplicate values.*
16. `SELECT DISTINCT department_id, job_title FROM employees;`
    *DISTINCT works on the whole row combination.*
17. `SELECT * FROM orders WHERE status <> 'delivered';`
    *Excludes only exact matches (NULLs would be dropped too, but none here).*
18. `SELECT product_name, price FROM products ORDER BY price DESC LIMIT 1;`
    *Sort descending then take top row — same as MAX but manual.*
19. `SELECT * FROM employees WHERE hire_date < '2020-01-01';`
    *Direct date comparison.*
20. `SELECT * FROM customers WHERE city IN ('Gwalior','Agra');`
    *IN is shorthand for multiple OR conditions.*
21. `SELECT first_name || ' ' || last_name AS full_name FROM employees;`
    *|| concatenates strings.*
22. `SELECT * FROM products ORDER BY category, price DESC;`
    *Multi-column sort: first by category, then price within it.*
23. `SELECT * FROM order_items WHERE quantity > 5;`
    *Simple numeric filter.*
24. `SELECT * FROM employees WHERE salary IN (55000,57000,65000);`
    *IN matches any listed value.*
25. `SELECT customer_name, signup_date FROM customers WHERE signup_date > '2021-12-31';`
    *Date filter for "after 2021".*
26. `SELECT order_id, order_date FROM orders ORDER BY order_date ASC;`
    *ASC is default but explicit here.*
27. `SELECT * FROM products WHERE product_name LIKE '%e%';`
    *% on both sides finds anywhere in string.*
28. `SELECT * FROM employees WHERE last_name NOT LIKE 'Singh';`
    *NOT LIKE excludes matching pattern.*
29. `SELECT * FROM products ORDER BY product_id LIMIT 5 OFFSET 5;`
    *Second page = skip first 5, take next 5.*
30. `SELECT first_name, ROUND(salary/12, 2) AS monthly_salary FROM employees;`
    *ROUND(value, decimals) formats the number.*
31. `SELECT * FROM employees WHERE job_title LIKE '%Executive';`
    *% before word matches ending pattern.*
32. `SELECT DISTINCT status FROM orders;`
    *Lists each unique status once.*

---

## Section 2: Aggregate Functions, GROUP BY, HAVING

1. `SELECT department_id, COUNT(*) FROM employees GROUP BY department_id;`
   *COUNT(*) counts rows per group.*
2. `SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;`
   *AVG computes mean per group.*
3. `SELECT MAX(salary) FROM employees;`
   *MAX finds the largest value overall.*
4. `SELECT category, MIN(price) FROM products GROUP BY category;`
   *MIN finds smallest value per group.*
5. `SELECT customer_id, COUNT(order_id) FROM orders GROUP BY customer_id;`
   *Counts rows (orders) per customer.*
6. `SELECT order_id, SUM(quantity*unit_price) AS total FROM order_items GROUP BY order_id;`
   *SUM aggregates the line-item totals per order.*
7. `SELECT department_id, COUNT(*) FROM employees GROUP BY department_id HAVING COUNT(*) > 3;`
   *HAVING filters after grouping (WHERE can't reference aggregates).*
8. `SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) > 2;`
   *Same pattern — filter groups by aggregate result.*
9. `SELECT category, SUM(stock_quantity) FROM products GROUP BY category;`
   *Sums a numeric column per group.*
10. `SELECT o.employee_id, SUM(oi.quantity*oi.unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.employee_id;`
    *JOIN first to link orders→items, then aggregate per rep.*
11. `SELECT status, COUNT(*) FROM orders GROUP BY status;`
    *Counts orders per status value.*
12. `SELECT department_id, MIN(salary), MAX(salary) FROM employees GROUP BY department_id;`
    *Two aggregates can run side by side in one GROUP BY.*
13. `SELECT SUM(salary) FROM employees;`
    *No GROUP BY = one total across all rows.*
14. `SELECT category, AVG(price) FROM products GROUP BY category HAVING AVG(price) > 1000;`
    *HAVING checks the aggregate result itself.*
15. `SELECT COUNT(DISTINCT customer_id) FROM orders;`
    *DISTINCT inside COUNT avoids counting repeat customers twice.*
16. `SELECT manager_id, COUNT(*) FROM employees GROUP BY manager_id;`
    *Counts direct reports per manager.*
17. `SELECT EXTRACT(YEAR FROM order_date) AS yr, COUNT(*) FROM orders GROUP BY yr;`
    *Groups by the extracted year value.*
18. `SELECT EXTRACT(MONTH FROM o.order_date) AS mon, SUM(oi.quantity*oi.unit_price) FROM orders o JOIN order_items oi ON o.order_id=oi.order_id WHERE EXTRACT(YEAR FROM o.order_date)=2023 GROUP BY mon ORDER BY mon;`
    *Filter year first, then group revenue by month.*
19. `SELECT department_id, SUM(salary), COUNT(*) FROM employees GROUP BY department_id;`
    *Both aggregates computed together per group.*
20. `SELECT product_id, SUM(quantity) FROM order_items GROUP BY product_id HAVING SUM(quantity) > 10;`
    *HAVING filters on the summed quantity.*
21. `SELECT COUNT(*), COUNT(manager_id) FROM employees;`
    *COUNT(*) counts all rows; COUNT(column) skips NULLs in that column.*
22. `SELECT country, COUNT(*) FROM customers GROUP BY country;`
    *Standard group-and-count.*
23. `SELECT o.customer_id, SUM(oi.quantity*oi.unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.customer_id ORDER BY total DESC LIMIT 1;`
    *Aggregate then sort descending, take top one.*
24. `SELECT category, COUNT(*), AVG(stock_quantity) FROM products GROUP BY category;`
    *Two aggregates in one grouped query.*
25. `SELECT department_id, job_title, AVG(salary) FROM employees GROUP BY department_id, job_title;`
    *Grouping by two columns creates finer buckets.*
26. `SELECT e.employee_id, e.first_name, COUNT(o.order_id) FROM employees e LEFT JOIN orders o ON e.employee_id=o.employee_id GROUP BY e.employee_id, e.first_name;`
    *LEFT JOIN keeps employees with zero orders, COUNT gives 0 for them.*
27. `SELECT department_id, AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) < 60000;`
    *HAVING with < condition on the aggregate.*
28. `SELECT department_id, STRING_AGG(first_name, ', ') FROM employees GROUP BY department_id;`
    *STRING_AGG concatenates group values into one text field.*
29. `SELECT p.category, SUM(oi.quantity*oi.unit_price) FROM order_items oi JOIN products p ON oi.product_id=p.product_id GROUP BY p.category;`
    *Join to get category, then sum revenue per category.*
30. `SELECT STDDEV(salary) FROM employees;`
    *STDDEV measures spread of salary values.*
31. `SELECT COUNT(*) FILTER (WHERE status='cancelled') * 100.0 / COUNT(*) AS cancel_pct FROM orders;`
    *FILTER restricts which rows count toward that specific aggregate.*

---

## Section 3: JOINs

1. `SELECT e.first_name, d.department_name FROM employees e JOIN departments d ON e.department_id=d.department_id;`
   *INNER JOIN keeps only matching rows on both sides.*
2. `SELECT o.order_id, c.customer_name FROM orders o JOIN customers c ON o.customer_id=c.customer_id;`
   *Same INNER JOIN pattern linking orders to customers.*
3. `SELECT d.*, e.first_name FROM departments d LEFT JOIN employees e ON d.department_id=e.department_id;`
   *LEFT JOIN keeps all departments even with no employees (NULLs shown).*
4. `SELECT e.first_name, d.department_name FROM employees e LEFT JOIN departments d ON e.department_id=d.department_id;`
   *LEFT JOIN keeps all employees even if department is missing.*
5. `SELECT d.* FROM departments d LEFT JOIN employees e ON d.department_id=e.department_id WHERE e.employee_id IS NULL;`
   *Rows with no match on the right side show NULL — filter on that.*
6. `SELECT c.* FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id WHERE o.order_id IS NULL;`
   *Same anti-join pattern for customers without orders.*
7. `SELECT o.order_id, p.product_name FROM orders o JOIN order_items oi ON o.order_id=oi.order_id JOIN products p ON oi.product_id=p.product_id;`
   *Chain of INNER JOINs across the three related tables.*
8. `SELECT e1.first_name AS employee, e2.first_name AS manager FROM employees e1 JOIN employees e2 ON e1.manager_id=e2.employee_id;`
   *Self join: same table aliased twice to link employee to their manager.*
9. `SELECT e1.first_name, e2.job_title AS manager_title FROM employees e1 JOIN employees e2 ON e1.manager_id=e2.employee_id;`
   *Same self-join, just selecting manager's job_title instead.*
10. `SELECT e.first_name, d.department_name FROM employees e FULL OUTER JOIN departments d ON e.department_id=d.department_id;`
    *FULL OUTER JOIN keeps unmatched rows from both sides.*
11. `SELECT * FROM products CROSS JOIN customers;`
    *CROSS JOIN pairs every row with every row (no ON condition).*
12. `SELECT c.customer_name, e.first_name AS rep, p.product_name FROM orders o JOIN customers c ON o.customer_id=c.customer_id JOIN employees e ON o.employee_id=e.employee_id JOIN order_items oi ON o.order_id=oi.order_id JOIN products p ON oi.product_id=p.product_id;`
    *Five-table join chain, connecting each foreign key in sequence.*
13. `SELECT c.customer_id, COUNT(o.order_id) FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id GROUP BY c.customer_id;`
    *LEFT JOIN + GROUP BY shows 0-order customers too.*
14. `SELECT p.* FROM products p LEFT JOIN order_items oi ON p.product_id=oi.product_id WHERE oi.order_item_id IS NULL;`
    *Products with no matching order_items row are never-ordered products.*
15. `SELECT e.first_name, d.location FROM employees e JOIN departments d ON e.department_id=d.department_id WHERE d.location='Pune';`
    *INNER JOIN then filter on the joined column.*
16. `SELECT DISTINCT ON (department_id) department_id, first_name, salary FROM employees ORDER BY department_id, salary DESC;`
    *DISTINCT ON keeps first row per group after sorting — a Postgres shortcut.*
17. `SELECT DISTINCT o.order_id FROM orders o JOIN order_items oi ON o.order_id=oi.order_id JOIN products p ON oi.product_id=p.product_id WHERE p.category='Electronics';`
    *Join down to products, filter category, DISTINCT avoids duplicate order rows.*
18. `SELECT e.first_name, d.department_name FROM employees e RIGHT JOIN departments d ON e.department_id=d.department_id;`
    *RIGHT JOIN keeps all rows from departments (the right table).*
19. `SELECT e2.first_name AS manager, COUNT(*) FROM employees e1 JOIN employees e2 ON e1.manager_id=e2.employee_id GROUP BY e2.first_name;`
    *Self join then group by manager to count their reports.*
20. `SELECT c.city, SUM(oi.quantity*oi.unit_price) FROM customers c JOIN orders o ON c.customer_id=o.customer_id JOIN order_items oi ON o.order_id=oi.order_id GROUP BY c.city;`
    *Three-table join then aggregate spend by city.*
21. `SELECT e.* FROM employees e LEFT JOIN orders o ON e.employee_id=o.employee_id WHERE o.order_id IS NULL;`
    *Anti-join: employees with zero matching orders.*
22. `SELECT oi1.product_id, oi2.product_id FROM order_items oi1 JOIN order_items oi2 ON oi1.order_id=oi2.order_id AND oi1.product_id < oi2.product_id;`
    *Self join on order_items to find product pairs within the same order.*
23. `SELECT o.order_id, c.customer_name, COUNT(oi.order_item_id) FROM orders o JOIN customers c ON o.customer_id=c.customer_id JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.order_id, c.customer_name;`
    *Join then count items per order.*
24. `SELECT d.location, SUM(e.salary) FROM departments d JOIN employees e ON d.department_id=e.department_id GROUP BY d.location;`
    *Join to bring in location, then sum salary per location.*
25. `SELECT e.first_name, d.department_name FROM employees e JOIN departments d USING(department_id);`
    *USING is a shorthand when both tables share the exact join column name.*
26. `SELECT e1.first_name FROM employees e1 JOIN employees e2 ON e1.manager_id=e2.employee_id WHERE e1.department_id <> e2.department_id;`
    *Self join then compare department_id across the two aliases.*
27. `SELECT c.customer_name, o.order_id, o.order_date, p.product_name FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id LEFT JOIN order_items oi ON o.order_id=oi.order_id LEFT JOIN products p ON oi.product_id=p.product_id;`
    *Chained LEFT JOINs preserve customers even with no orders/items.*
28. `SELECT category, product_name FROM (SELECT p.category, p.product_name, SUM(oi.quantity) AS qty, RANK() OVER (PARTITION BY p.category ORDER BY SUM(oi.quantity) DESC) AS rnk FROM order_items oi JOIN products p ON oi.product_id=p.product_id GROUP BY p.category, p.product_name) t WHERE rnk=1;`
    *Aggregate quantity per product, rank within category, keep rank 1.*
29. `SELECT DISTINCT e.* FROM employees e JOIN departments d ON e.department_id=d.department_id JOIN orders o ON e.employee_id=o.employee_id WHERE d.department_name='Sales';`
    *Join through orders to confirm they've handled at least one; DISTINCT avoids repeats.*
30. `SELECT c.customer_id FROM customers c JOIN orders o ON c.customer_id=o.customer_id GROUP BY c.customer_id HAVING COUNT(*) = COUNT(*) FILTER (WHERE o.status='cancelled');`
    *FILTER counts only cancelled rows; if it equals total count, every order was cancelled.*

---

## Section 4: Subqueries

1. `SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);`
   *Scalar subquery returns one number to compare against.*
2. `SELECT customer_id FROM orders GROUP BY customer_id ORDER BY COUNT(*) DESC LIMIT 1;`
   *(Simplest form — no subquery strictly needed, aggregate + sort does it.)*
3. `SELECT * FROM employees e1 WHERE salary = (SELECT MAX(salary) FROM employees e2 WHERE e2.department_id=e1.department_id);`
   *Correlated subquery re-runs per outer row, matching department_id.*
4. `SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);`
   *Same scalar subquery pattern as Q1, applied to products.*
5. `SELECT * FROM customers WHERE customer_id IN (SELECT customer_id FROM orders);`
   *IN checks membership against the subquery's result set.*
6. `SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id);`
   *EXISTS just checks if any matching row exists — often faster than IN.*
7. `SELECT * FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id);`
   *Negating EXISTS finds customers with zero matches.*
8. `SELECT * FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders WHERE customer_id IS NOT NULL);`
   *NOT IN breaks silently if the subquery has NULLs — must exclude NULLs explicitly.*
9. `SELECT order_id, (SELECT SUM(quantity*unit_price) FROM order_items oi WHERE oi.order_id=o.order_id) AS total FROM orders o;`
   *Correlated subquery in SELECT computes a per-row value.*
10. `SELECT * FROM products WHERE price < ANY (SELECT salary/12 FROM employees);`
    *ANY is true if the condition holds against at least one subquery value.*
11. `SELECT * FROM products WHERE price < ALL (SELECT salary/12 FROM employees WHERE department_id=2);`
    *ALL requires the condition to hold against every subquery value.*
12. `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`
    *Excluding the overall max and taking MAX again gives the second highest.*
13. `SELECT d.department_name, (SELECT COUNT(*) FROM employees e WHERE e.department_id=d.department_id) FROM departments d;`
    *Correlated subquery counts employees matching each outer department row.*
14. `SELECT customer_id FROM (SELECT customer_id, SUM(quantity*unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY customer_id) t WHERE total > (SELECT AVG(total) FROM (SELECT SUM(quantity*unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.customer_id) t2);`
    *Compute each customer's total, then compare against the average of all totals (a CTE makes this cleaner).*
15. `SELECT * FROM order_items WHERE product_id = (SELECT product_id FROM products ORDER BY price DESC LIMIT 1);`
    *Subquery finds the single most expensive product_id, outer filters by it.*
16. `SELECT * FROM employees WHERE employee_id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);`
    *Anyone never listed as a manager_id has no subordinates.*
17. `SELECT department_id FROM employees GROUP BY department_id HAVING AVG(salary) > (SELECT AVG(salary) FROM employees WHERE department_id = (SELECT department_id FROM departments WHERE department_name='Engineering'));`
    *Subquery finds Engineering's avg salary, HAVING compares other departments to it.*
18. `SELECT customer_id FROM orders WHERE order_date = (SELECT MIN(order_date) FROM orders);`
    *Subquery finds the earliest date, outer matches the row(s) with it.*
19. `SELECT p.*, CASE WHEN p.stock_quantity < (SELECT AVG(stock_quantity) FROM products p2 WHERE p2.category=p.category) THEN 'Below Avg' ELSE 'Above Avg' END FROM products p;`
    *Correlated subquery computes each category's average stock for comparison.*
20. `SELECT DISTINCT c.* FROM customers c WHERE EXISTS (SELECT 1 FROM orders o JOIN order_items oi ON o.order_id=oi.order_id JOIN products p ON oi.product_id=p.product_id WHERE o.customer_id=c.customer_id AND p.category='Electronics');`
    *Nested EXISTS checks the full chain from customer down to product category.*
21. `SELECT * FROM employees e1 WHERE salary < (SELECT AVG(salary) FROM employees e2 WHERE e2.department_id=e1.department_id);`
    *Correlated subquery gives each row its own department's average.*
22. `SELECT product_id FROM order_items GROUP BY product_id ORDER BY SUM(quantity) DESC LIMIT 1;`
    *Aggregate then sort — simplest way to find top seller (subquery version wraps this in WHERE = MAX(...)).*
23. `SELECT o.order_id FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.order_id HAVING SUM(oi.quantity*oi.unit_price) < (SELECT AVG(total) FROM (SELECT SUM(quantity*unit_price) AS total FROM order_items GROUP BY order_id) t);`
    *Pre-aggregate order totals in a derived table, compare each order's total to the overall average.*
24. `SELECT * FROM employees WHERE department_id IN (SELECT department_id FROM departments WHERE department_name IN ('Sales','Marketing'));`
    *Subquery resolves department names to their ids first.*
25. `SELECT department_name FROM departments WHERE department_id = (SELECT department_id FROM employees WHERE salary = (SELECT MAX(salary) FROM employees));`
    *Inner subquery finds max salary, next level finds that employee's department_id, outer gets the name.*
26. `SELECT * FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders WHERE status <> 'delivered');`
    *Excludes anyone who has even one non-delivered order.*
27. `SELECT e1.*, (SELECT MAX(salary) FROM employees e2 WHERE e2.department_id=e1.department_id) AS dept_max FROM employees e1;`
    *Correlated subquery adds a comparison column without collapsing rows.*
28. `SELECT * FROM products WHERE stock_quantity > (SELECT MIN(stock_quantity) FROM products) AND stock_quantity < (SELECT MAX(stock_quantity) FROM products);`
    *Two scalar subqueries define the open range boundaries.*
29. `SELECT * FROM (SELECT department_id, AVG(salary) AS avg_sal, COUNT(*) AS cnt FROM employees GROUP BY department_id) sub WHERE cnt > 2;`
    *A derived table (subquery in FROM) lets you filter on already-aggregated columns.*
30. `SELECT * FROM employees WHERE first_name IN (SELECT customer_name FROM customers);`
    *Syntax practice only — likely 0 rows since names don't overlap between tables.*

---

## Section 5: Window Functions

1. `SELECT *, RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) FROM employees;`
   *PARTITION BY resets ranking per department; ORDER BY defines the ranking order.*
2. `SELECT *, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) FROM employees;`
   *DENSE_RANK doesn't skip numbers after a tie, unlike RANK.*
3. `SELECT *, ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) FROM employees;`
   *ROW_NUMBER always gives unique sequential numbers, even with ties.*
4. `SELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn FROM employees) t WHERE rn <= 2;`
   *Wrap the window calc in a subquery so you can filter on it (window functions can't be used directly in WHERE).*
5. `SELECT *, AVG(salary) OVER () FROM employees;`
   *Empty OVER() means the window is the entire result set — one company-wide average repeated per row.*
6. `SELECT *, AVG(salary) OVER (PARTITION BY department_id) FROM employees;`
   *Shows each row alongside its department average without collapsing rows like GROUP BY would.*
7. `SELECT order_id, order_date, SUM(quantity*unit_price) OVER (ORDER BY order_date) FROM orders o JOIN order_items oi ON o.order_id=oi.order_id;`
   *Ordering without PARTITION BY makes SUM accumulate row by row (running total).*
8. `SELECT *, COUNT(*) OVER (PARTITION BY customer_id ORDER BY order_date) FROM orders;`
   *Running count per customer as orders are processed in date order.*
9. `SELECT *, LAG(salary) OVER (ORDER BY hire_date) FROM employees;`
   *LAG pulls the value from the previous row in the specified order.*
10. `SELECT *, LEAD(salary) OVER (ORDER BY hire_date) FROM employees;`
    *LEAD is the mirror of LAG — pulls the next row's value.*
11. `SELECT o.*, LAG(SUM(oi.quantity*oi.unit_price)) OVER (PARTITION BY o.customer_id ORDER BY o.order_date) FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.order_id, o.customer_id, o.order_date;`
    *Aggregate order totals first, then LAG within each customer's order history.*
12. `SELECT *, NTILE(4) OVER (ORDER BY salary) FROM employees;`
    *NTILE splits rows into N roughly equal buckets based on order.*
13. `SELECT *, FIRST_VALUE(first_name) OVER (PARTITION BY department_id ORDER BY salary DESC) FROM employees;`
    *FIRST_VALUE grabs the first row's value within each ordered partition.*
14. `SELECT *, LAST_VALUE(first_name) OVER (PARTITION BY department_id ORDER BY salary DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM employees;`
    *LAST_VALUE needs an explicit full-partition frame, or it only looks up to the current row by default.*
15. `SELECT * FROM (SELECT *, RANK() OVER (PARTITION BY category ORDER BY price DESC) AS rnk FROM products) t WHERE rnk=1;`
    *Same rank-then-filter pattern as Q4, applied per category.*
16. `SELECT order_date, SUM(quantity*unit_price) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) FROM orders o JOIN order_items oi ON o.order_id=oi.order_id;`
    *ROWS BETWEEN defines a sliding 3-row window for the moving average/sum.*
17. `SELECT *, salary / SUM(salary) OVER (PARTITION BY department_id) AS pct_of_dept FROM employees;`
    *Dividing individual value by the partition's window SUM gives a share/percentage.*
18. `SELECT *, CUME_DIST() OVER (ORDER BY salary) FROM employees;`
    *CUME_DIST shows the proportion of rows with a value less than or equal to the current one.*
19. `SELECT *, MAX(order_date) OVER (PARTITION BY customer_id) FROM orders;`
    *Window MAX shows the latest date per customer without collapsing all their order rows.*
20. `SELECT *, RANK() OVER (ORDER BY hire_date) FROM employees;`
    *No PARTITION BY means ranking is across the whole company.*
21. `SELECT *, salary - LAG(salary) OVER (PARTITION BY department_id ORDER BY salary) AS diff FROM employees;`
    *Subtracting LAG's result from current row gives the gap between consecutive salaries.*
22. `SELECT *, PERCENT_RANK() OVER (ORDER BY price) FROM products;`
    *PERCENT_RANK gives a 0-to-1 relative standing based on order.*
23. `WITH monthly AS (SELECT DATE_TRUNC('month', o.order_date) AS mon, SUM(oi.quantity*oi.unit_price) AS rev FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY mon) SELECT *, LAG(rev) OVER (ORDER BY mon) FROM monthly;`
    *Aggregate to monthly level first in a CTE, then apply LAG on that smaller result.*
24. `SELECT oi.*, SUM(oi.quantity*oi.unit_price) OVER (PARTITION BY oi.order_id) FROM order_items oi;`
    *Window SUM shows the order's total on every line item row, unlike GROUP BY which would collapse them.*
25. *(Conceptual — check for repeated salary values; where ties exist, RANK skips subsequent numbers while ROW_NUMBER doesn't.)*
    *Ties are the key difference: RANK leaves gaps, ROW_NUMBER never does.*
26. `SELECT * FROM (SELECT *, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS drnk FROM employees) t WHERE drnk=2;`
    *DENSE_RANK avoids skipped numbers, so "2" reliably means second distinct salary level.*
27. `WITH totals AS (SELECT customer_id, SUM(quantity*unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY customer_id) SELECT * FROM (SELECT *, RANK() OVER (ORDER BY total DESC) AS rnk FROM totals) t WHERE rnk <= 3;`
    *Aggregate per customer in a CTE, then rank and filter top 3 in the outer query.*
28. `SELECT *, MAX(salary) OVER (PARTITION BY department_id) - salary AS gap_from_top FROM employees;`
    *Window MAX avoids a separate correlated subquery for the same per-department max.*
29. `SELECT *, RANK() OVER (PARTITION BY order_id ORDER BY quantity DESC) FROM order_items;`
    *Same PARTITION BY pattern, ranking items within each order instead of department.*
30. `WITH ranked AS (SELECT *, RANK() OVER (PARTITION BY category ORDER BY price DESC) AS rnk FROM products) SELECT * FROM ranked WHERE rnk = 1;`
    *Classic pattern: compute the window value in a CTE, then filter cleanly in the final SELECT.*

---

## Section 6: String, Date, and Conditional Functions

1. `SELECT UPPER(first_name || ' ' || last_name) FROM employees;`
   *UPPER converts the whole concatenated string to caps.*
2. `SELECT LOWER(customer_name) FROM customers;`
   *LOWER does the opposite conversion.*
3. `SELECT LEFT(first_name, 3) FROM employees;`
   *LEFT grabs a fixed number of characters from the start.*
4. `SELECT LENGTH(last_name) FROM employees;`
   *LENGTH returns character count.*
5. `SELECT TRIM(product_name) FROM products;`
   *TRIM removes leading/trailing whitespace.*
6. `SELECT *, CASE WHEN salary < 50000 THEN 'Low' WHEN salary < 90000 THEN 'Medium' ELSE 'High' END FROM employees;`
   *CASE evaluates conditions top to bottom and returns the first match.*
7. `SELECT *, CASE WHEN status='placed' THEN 'Order Received' WHEN status='shipped' THEN 'On the Way' WHEN status='delivered' THEN 'Completed' ELSE 'Cancelled' END FROM orders;`
   *Maps internal codes to friendlier display text.*
8. `SELECT *, EXTRACT(YEAR FROM AGE(CURRENT_DATE, hire_date)) AS tenure_years FROM employees;`
   *AGE computes an interval, EXTRACT pulls just the year portion.*
9. `SELECT order_id, TO_CHAR(order_date, 'Month') FROM orders;`
   *TO_CHAR formats a date using a pattern string.*
10. `SELECT TO_CHAR(order_date, 'DD-MM-YYYY') FROM orders;`
    *Different pattern for a different display format.*
11. `SELECT first_name, CURRENT_DATE - hire_date AS days_since_hire FROM employees;`
    *Subtracting two dates gives an integer number of days in Postgres.*
12. `SELECT REPLACE(product_name, 'Desk', 'Table') FROM products;`
    *REPLACE swaps every occurrence of one substring with another.*
13. `SELECT customer_name || ', ' || city FROM customers;`
    *Concatenation with a literal separator string.*
14. `SELECT product_name, POSITION('a' IN product_name) FROM products;`
    *POSITION returns the 1-based index of the first match, 0 if not found.*
15. `SELECT REVERSE(first_name) FROM employees;`
    *REVERSE flips character order.*
16. `SELECT *, CASE WHEN order_date > CURRENT_DATE - INTERVAL '90 days' THEN 'Recent' ELSE 'Old' END FROM orders;`
    *INTERVAL lets you do date arithmetic directly in the condition.*
17. `SELECT INITCAP(product_name) FROM products;`
    *INITCAP capitalizes the first letter of each word.*
18. `SELECT *, CASE WHEN department_id=1 THEN (CASE WHEN salary > 90000 THEN 'Senior Eng' ELSE 'Junior Eng' END) ELSE 'Other Dept' END FROM employees;`
    *A CASE expression can itself contain another CASE for layered logic.*
19. `SELECT order_id, TO_CHAR(order_date, 'Day') FROM orders;`
    *'Day' pattern in TO_CHAR gives the full weekday name.*
20. `SELECT DATE_TRUNC('month', order_date) FROM orders;`
    *DATE_TRUNC rounds a date down to the start of the given unit.*
21. `SELECT COALESCE(manager_id::text, 'No Manager') FROM employees;`
    *COALESCE returns the first non-NULL value; casting lets text and number mix.*
22. `SELECT NULLIF(stock_quantity, 0) FROM products;`
    *NULLIF returns NULL if the two arguments are equal, otherwise the first value.*
23. `SELECT 'Hello, ' || first_name || '!' FROM employees;`
    *Plain string concatenation with literals mixed in.*
24. `SELECT SPLIT_PART(customer_name, ' ', 1) FROM customers;`
    *SPLIT_PART breaks a string by a delimiter and returns the Nth piece.*
25. `SELECT *, CASE WHEN stock_quantity = 0 THEN 'Out of Stock' WHEN stock_quantity < 50 THEN 'Low Stock' ELSE 'In Stock' END FROM products;`
    *Ordered CASE conditions catch the most specific case (0) before the broader one (<50).*
26. `SELECT AGE(hire_date, '2018-01-01') FROM employees WHERE employee_id = 2;`
    *AGE(date1, date2) returns the interval between two dates.*
27. `SELECT TO_CHAR(TO_DATE('2023-05-01','YYYY-MM-DD'), 'Mon DD, YYYY');`
    *TO_DATE parses text into a date, TO_CHAR formats it back out differently.*
28. `SELECT o.order_id, CASE WHEN SUM(oi.quantity*oi.unit_price) > 5000 THEN 'High Priority' ELSE 'Normal' END FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.order_id;`
    *Aggregate the order value first, then apply CASE logic on the summed result.*
29. `SELECT * FROM employees WHERE LENGTH(first_name) < 5;`
    *Simple length check in WHERE.*
30. `SELECT LEFT(d.department_name, 2) || e.employee_id AS display_code FROM employees e JOIN departments d ON e.department_id=d.department_id;`
    *Combines a string function with concatenation across joined tables.*

---

## Section 7: CTEs & Set Operations

1. `WITH dept_avg AS (SELECT department_id, AVG(salary) AS avg_sal FROM employees GROUP BY department_id) SELECT * FROM dept_avg WHERE avg_sal > 60000;`
   *CTE holds the aggregated result so the outer query can filter on it plainly.*
2. `WITH customer_totals AS (SELECT customer_id, SUM(quantity*unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY customer_id) SELECT * FROM customer_totals ORDER BY total DESC LIMIT 3;`
   *Same pattern — pre-aggregate in the CTE, then sort/limit outside.*
3. `SELECT * FROM employees WHERE department_id=1 AND salary>70000 UNION SELECT * FROM employees WHERE department_id=2 AND salary>55000;`
   *UNION merges two separate result sets and removes duplicate rows.*
4. `... UNION ALL ...` *(same query, swap UNION for UNION ALL)*
   *UNION ALL keeps duplicates and is faster since it skips the de-dup step.*
5. `SELECT employee_id FROM employees WHERE salary>50000 INTERSECT SELECT employee_id FROM employees WHERE department_id=1;`
   *INTERSECT keeps only rows appearing in both result sets.*
6. `SELECT customer_id FROM orders EXCEPT SELECT customer_id FROM orders WHERE status='delivered';`
   *EXCEPT keeps rows from the first query that don't appear in the second.*
7. `WITH RECURSIVE emp_tree AS (SELECT * FROM employees WHERE employee_id=1 UNION ALL SELECT e.* FROM employees e JOIN emp_tree t ON e.manager_id=t.employee_id) SELECT * FROM emp_tree;`
   *Base case picks the starting manager; recursive part repeatedly finds their reports.*
8. `WITH RECURSIVE emp_tree AS (SELECT employee_id, manager_id, 0 AS lvl FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.employee_id, e.manager_id, t.lvl+1 FROM employees e JOIN emp_tree t ON e.manager_id=t.employee_id) SELECT * FROM emp_tree;`
   *A counter column incremented each recursive step tracks hierarchy depth.*
9. `WITH monthly AS (SELECT DATE_TRUNC('month', o.order_date) AS mon, SUM(oi.quantity*oi.unit_price) AS rev FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY mon) SELECT *, rev - LAG(rev) OVER (ORDER BY mon) AS growth FROM monthly;`
   *CTE aggregates first, then a window function computes month-over-month change.*
10. `WITH cte1 AS (SELECT department_id, AVG(salary) AS avg_sal FROM employees GROUP BY department_id), cte2 AS (SELECT AVG(salary) AS company_avg FROM employees) SELECT * FROM cte1, cte2 WHERE cte1.avg_sal > cte2.company_avg;`
    *Two independent CTEs can be cross-joined/compared in the final SELECT.*
11. `WITH ranked AS (SELECT p.category, p.product_name, SUM(oi.quantity) AS qty, ROW_NUMBER() OVER (PARTITION BY p.category ORDER BY SUM(oi.quantity) DESC) AS rn FROM order_items oi JOIN products p ON oi.product_id=p.product_id GROUP BY p.category, p.product_name) SELECT * FROM ranked WHERE rn=1;`
    *Aggregate quantity sold per product, rank within category, keep the top row.*
12. `WITH high_earners AS (SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)) SELECT h.*, d.department_name FROM high_earners h JOIN departments d ON h.department_id=d.department_id;`
    *CTE isolates the filtered set first, then a normal JOIN adds department info.*
13. `SELECT first_name AS name FROM employees UNION SELECT customer_name FROM customers;`
    *UNION works across any two queries as long as column count/types line up.*
14. `SELECT product_id FROM products EXCEPT SELECT product_id FROM order_items;`
    *EXCEPT gives products that never appear in any order line.*
15. `SELECT customer_id FROM orders WHERE order_date BETWEEN '2023-01-01' AND '2023-03-31' INTERSECT SELECT customer_id FROM orders WHERE order_date BETWEEN '2023-04-01' AND '2023-06-30';`
    *INTERSECT keeps only customer_ids present in both quarterly result sets.*
16. `WITH sales_summary AS (SELECT o.employee_id, COUNT(*) AS total_orders, SUM(oi.quantity*oi.unit_price) AS total_revenue FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY o.employee_id) SELECT * FROM sales_summary ORDER BY total_revenue DESC LIMIT 1;`
    *Build the summary table in a CTE, then sort/limit for the top performer.*
17. `WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 10) SELECT * FROM nums;`
    *Recursive CTE without any table — pure generated sequence, common for series/date generation.*
18. `WITH banded AS (SELECT *, CASE WHEN salary<50000 THEN 'Low' WHEN salary<90000 THEN 'Medium' ELSE 'High' END AS band FROM employees) SELECT band, COUNT(*) FROM banded GROUP BY band;`
    *CASE labels are computed once in the CTE, then reused/grouped in the outer query.*
19. `WITH totals AS (SELECT department_id, SUM(salary) AS total_sal FROM employees GROUP BY department_id), counts AS (SELECT department_id, COUNT(*) AS cnt FROM employees GROUP BY department_id) SELECT * FROM totals JOIN counts USING(department_id);`
    *Two separately-built CTEs joined together for a combined report.*
20. `WITH last_orders AS (SELECT customer_id, MAX(order_date) AS last_date FROM orders GROUP BY customer_id) SELECT * FROM last_orders WHERE last_date < CURRENT_DATE - INTERVAL '60 days';`
    *CTE finds each customer's most recent order, outer query flags stale ones.*
21. `SELECT *, 'Cancelled Group' AS grp FROM orders WHERE status='cancelled' UNION ALL SELECT *, 'Placed Group' FROM orders WHERE status='placed';`
    *A literal label column lets you tell which branch of the UNION ALL a row came from.*
22. `WITH order_totals AS (SELECT order_id, SUM(quantity*unit_price) AS total FROM order_items GROUP BY order_id) SELECT o.* FROM orders o JOIN order_totals ot ON o.order_id=ot.order_id WHERE ot.total < (SELECT AVG(total) FROM order_totals);`
    *CTE pre-computes totals once, then both the JOIN and the subquery reuse it.*
23. `WITH RECURSIVE chain AS (SELECT * FROM employees WHERE employee_id=6 UNION ALL SELECT e.* FROM employees e JOIN chain c ON e.employee_id=c.manager_id) SELECT * FROM chain;`
    *Recursive CTE walking upward through manager_id instead of downward through reports.*
24. `WITH ranked AS (SELECT *, RANK() OVER (PARTITION BY department_id ORDER BY salary ASC) AS rnk FROM employees) SELECT * FROM ranked WHERE rnk=1;`
    *Same rank-and-filter pattern, just ordered ascending to find the lowest instead of highest.*
25. `SELECT department_id FROM departments EXCEPT SELECT department_id FROM employees WHERE salary > 100000;`
    *EXCEPT lists departments not appearing in the high-salary result set.*
26. `WITH yearly AS (SELECT EXTRACT(YEAR FROM o.order_date) AS yr, COUNT(DISTINCT o.order_id) AS orders, SUM(oi.quantity*oi.unit_price) AS revenue, COUNT(DISTINCT o.customer_id) AS customers FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY yr) SELECT * FROM yearly ORDER BY yr;`
    *One CTE computes all three yearly metrics together, then sorted for readability.*
27. `SELECT product_id FROM products WHERE category='Electronics' INTERSECT SELECT product_id FROM order_items;`
    *INTERSECT confirms the product_id exists in both the category filter and the order history.*
28. `WITH step1 AS (SELECT order_id, customer_id, SUM(quantity*unit_price) AS total FROM orders o JOIN order_items oi ON o.order_id=oi.order_id GROUP BY order_id, customer_id), step2 AS (SELECT customer_id, SUM(total) AS grand_total FROM step1 GROUP BY customer_id) SELECT * FROM step2 ORDER BY grand_total DESC LIMIT 1;`
    *step2 references step1 — each CTE builds on the previous one's aggregation level.*
29. `(SELECT 'Employee' AS type, first_name AS name, salary AS value FROM employees ORDER BY salary DESC LIMIT 1) UNION (SELECT 'Product', product_name, price FROM products ORDER BY price DESC LIMIT 1);`
    *Parentheses around each SELECT let LIMIT apply before the UNION combines them.*
30. `WITH RECURSIVE fib(a,b) AS (SELECT 0,1 UNION ALL SELECT b, a+b FROM fib WHERE b < 100) SELECT a FROM fib;`
    *Each recursive step shifts the pair forward, building the Fibonacci sequence.*

---

**Note:** Kuch queries (jaise Section 4 Q2, Q22, Section 5 Q25) me simpler alternative bhi diya hai jaha subquery zaroori nahi thi — real interviews me bhi simplest correct approach hi best hoti hai. Agar koi specific query pe deeper explanation chahiye (step-by-step execution order samajhna ho), bata dena.