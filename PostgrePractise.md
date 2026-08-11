# PostgreSQL Practice Set — 7 Sections × 30+ Queries

Adarsh, ye ek complete practice sheet hai — pehle schema + data create karo, phir har section ke questions try karo. Solutions nahi diye (jaisa maanga tha), sirf hint diya hai taaki khud likhte waqt approach clear rahe.

---

## Step 1: Create Schema

```sql
DROP TABLE IF EXISTS order_items, orders, products, customers, employees, departments CASCADE;

CREATE TABLE departments (
    department_id   SERIAL PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL,
    location        VARCHAR(50)
);

CREATE TABLE employees (
    employee_id     SERIAL PRIMARY KEY,
    first_name      VARCHAR(50),
    last_name       VARCHAR(50),
    department_id   INT REFERENCES departments(department_id),
    manager_id      INT REFERENCES employees(employee_id),
    job_title       VARCHAR(50),
    salary          NUMERIC(10,2),
    hire_date       DATE
);

CREATE TABLE customers (
    customer_id     SERIAL PRIMARY KEY,
    customer_name   VARCHAR(50),
    city            VARCHAR(50),
    country         VARCHAR(50),
    signup_date     DATE
);

CREATE TABLE products (
    product_id      SERIAL PRIMARY KEY,
    product_name    VARCHAR(50),
    category        VARCHAR(50),
    price           NUMERIC(10,2),
    stock_quantity  INT
);

CREATE TABLE orders (
    order_id        SERIAL PRIMARY KEY,
    customer_id     INT REFERENCES customers(customer_id),
    employee_id     INT REFERENCES employees(employee_id),
    order_date      DATE,
    status          VARCHAR(20)  -- 'placed','shipped','delivered','cancelled'
);

CREATE TABLE order_items (
    order_item_id   SERIAL PRIMARY KEY,
    order_id        INT REFERENCES orders(order_id),
    product_id      INT REFERENCES products(product_id),
    quantity        INT,
    unit_price      NUMERIC(10,2)
);
```

## Step 2: Insert Sample Data

```sql
-- Departments
INSERT INTO departments (department_name, location) VALUES
('Engineering', 'Pune'),
('Sales', 'Mumbai'),
('Marketing', 'Bangalore'),
('HR', 'Delhi'),
('Support', 'Gwalior');

-- Employees (manager_id references employee_id, top managers = NULL)
INSERT INTO employees (first_name, last_name, department_id, manager_id, job_title, salary, hire_date) VALUES
('Rohit', 'Sharma', 1, NULL, 'Engineering Manager', 120000, '2018-01-15'),
('Aditi', 'Verma', 1, 1, 'Backend Developer', 75000, '2020-03-10'),
('Karan', 'Mehta', 1, 1, 'Frontend Developer', 70000, '2021-06-01'),
('Sneha', 'Rao', 1, 1, 'DevOps Engineer', 80000, '2019-11-20'),
('Vikram', 'Singh', 2, NULL, 'Sales Manager', 110000, '2017-05-05'),
('Priya', 'Nair', 2, 5, 'Sales Executive', 55000, '2021-02-14'),
('Arjun', 'Kapoor', 2, 5, 'Sales Executive', 57000, '2022-01-10'),
('Neha', 'Joshi', 3, NULL, 'Marketing Manager', 95000, '2018-08-23'),
('Rahul', 'Gupta', 3, 8, 'SEO Specialist', 50000, '2022-04-18'),
('Divya', 'Iyer', 3, 8, 'Content Strategist', 52000, '2023-01-09'),
('Manoj', 'Tiwari', 4, NULL, 'HR Manager', 90000, '2016-09-30'),
('Kavita', 'Das', 4, 11, 'HR Executive', 45000, '2021-07-15'),
('Suresh', 'Reddy', 5, NULL, 'Support Lead', 65000, '2019-02-25'),
('Anjali', 'Bhat', 5, 13, 'Support Executive', 40000, '2022-10-01'),
('Amit', 'Chawla', 5, 13, 'Support Executive', 42000, '2023-05-12');

-- Customers
INSERT INTO customers (customer_name, city, country, signup_date) VALUES
('Amit Traders', 'Agra', 'India', '2021-01-05'),
('Global Foods', 'Delhi', 'India', '2020-11-20'),
('Nisha Retail', 'Mumbai', 'India', '2022-03-15'),
('Fresh Mart', 'Pune', 'India', '2021-07-08'),
('Star Electronics', 'Bangalore', 'India', '2019-05-01'),
('Blue Ocean Ltd', 'London', 'UK', '2020-02-17'),
('Sunrise Corp', 'New York', 'USA', '2022-08-30'),
('Silver Line', 'Toronto', 'Canada', '2021-12-11'),
('Green Valley', 'Gwalior', 'India', '2023-02-02'),
('Metro Supplies', 'Chennai', 'India', '2020-09-19');

-- Products
INSERT INTO products (product_name, category, price, stock_quantity) VALUES
('Wireless Mouse', 'Electronics', 599.00, 150),
('Mechanical Keyboard', 'Electronics', 2499.00, 80),
('USB-C Cable', 'Electronics', 199.00, 300),
('Office Chair', 'Furniture', 4999.00, 40),
('Study Table', 'Furniture', 6999.00, 25),
('Notebook Pack', 'Stationery', 149.00, 500),
('Gel Pen Set', 'Stationery', 99.00, 600),
('LED Desk Lamp', 'Electronics', 899.00, 100),
('Bookshelf', 'Furniture', 3499.00, 30),
('Water Bottle', 'Accessories', 299.00, 200),
('Backpack', 'Accessories', 1299.00, 90),
('Headphones', 'Electronics', 1799.00, 120);

-- Orders
INSERT INTO orders (customer_id, employee_id, order_date, status) VALUES
(1, 6, '2023-01-10', 'delivered'),
(2, 6, '2023-01-15', 'delivered'),
(3, 7, '2023-02-01', 'shipped'),
(1, 6, '2023-02-05', 'cancelled'),
(4, 7, '2023-02-20', 'delivered'),
(5, 6, '2023-03-01', 'delivered'),
(6, 7, '2023-03-10', 'shipped'),
(7, 6, '2023-03-18', 'delivered'),
(8, 7, '2023-04-02', 'placed'),
(9, 6, '2023-04-11', 'delivered'),
(10, 7, '2023-04-25', 'delivered'),
(2, 6, '2023-05-03', 'delivered'),
(3, 7, '2023-05-14', 'shipped'),
(4, 6, '2023-05-30', 'delivered'),
(5, 7, '2023-06-06', 'placed'),
(1, 6, '2023-06-19', 'delivered'),
(6, 7, '2023-07-01', 'delivered'),
(7, 6, '2023-07-15', 'cancelled'),
(9, 7, '2023-08-02', 'delivered'),
(10, 6, '2023-08-20', 'shipped');

-- Order Items
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 2, 599.00), (1, 3, 5, 199.00),
(2, 2, 1, 2499.00), (2, 6, 10, 149.00),
(3, 4, 1, 4999.00),
(4, 8, 2, 899.00),
(5, 1, 3, 599.00), (5, 10, 4, 299.00),
(6, 5, 1, 6999.00),
(7, 2, 2, 2499.00),
(8, 12, 1, 1799.00), (8, 11, 1, 1299.00),
(9, 6, 20, 149.00), (9, 7, 15, 99.00),
(10, 9, 1, 3499.00),
(11, 1, 5, 599.00),
(12, 3, 8, 199.00),
(13, 8, 3, 899.00),
(14, 4, 2, 4999.00),
(15, 2, 1, 2499.00),
(16, 10, 6, 299.00), (16, 7, 10, 99.00),
(17, 5, 1, 6999.00),
(18, 12, 2, 1799.00),
(19, 11, 3, 1299.00),
(20, 1, 10, 599.00), (20, 6, 5, 149.00);
```

Run `SELECT * FROM employees;` etc. to sanity-check row counts before starting.

---

## Section 1: Basic SELECT, WHERE, ORDER BY, LIMIT/OFFSET (30 Queries)

1. Sabhi employees ki first_name aur salary nikaalo.
   *Hint: simple SELECT column list.*
2. 70000 se zyada salary wale employees list karo.
   *Hint: WHERE with comparison operator.*
3. Department_id 1 ya 2 wale employees dikhao.
   *Hint: IN operator.*
4. Jin employees ka manager_id NULL hai unko nikaalo (top managers).
   *Hint: IS NULL, not `= NULL`.*
5. 2021 me hire hue employees list karo.
   *Hint: EXTRACT(YEAR FROM hire_date) ya BETWEEN date range.*
6. Salary ke basis par employees ko descending order me sort karo.
   *Hint: ORDER BY salary DESC.*
7. Top 5 highest paid employees nikaalo.
   *Hint: ORDER BY + LIMIT.*
8. 6th se 10th highest paid employee dikhao.
   *Hint: LIMIT with OFFSET.*
9. 'S' se start hone wale last_name wale employees dhoondo.
   *Hint: LIKE 'S%'.*
10. Job title me 'Manager' word contain karne wale rows nikaalo.
    *Hint: LIKE '%Manager%' or ILIKE for case-insensitive.*
11. Salary 50000 aur 90000 ke beech wale employees list karo.
    *Hint: BETWEEN.*
12. Customers jo India ke alawa kisi aur country se hain.
    *Hint: <> or != or NOT IN.*
13. NULL manager_id wale employees ka count sirf column select karke dikhao (bina COUNT function).
    *Hint: WHERE manager_id IS NULL, select rows only.*
14. Products jinki price 1000 se kam hai aur stock_quantity 100 se zyada hai.
    *Hint: AND condition.*
15. Distinct categories nikaalo products table se.
    *Hint: SELECT DISTINCT.*
16. Distinct department_id + job_title combinations employees table se.
    *Hint: DISTINCT on multiple columns.*
17. Orders jinka status 'delivered' nahi hai.
    *Hint: != or NOT IN, NULL-check bhi soch lo.*
18. Sabse costly product ka naam aur price nikaalo (bina MAX function ke, sirf ORDER BY + LIMIT se).
    *Hint: ORDER BY price DESC LIMIT 1.*
19. Employees jinki hire_date 2020-01-01 se pehle hai.
    *Hint: date comparison with '<'.*
20. Jo customer 'Gwalior' ya 'Agra' se hai unhe list karo.
    *Hint: IN or OR.*
21. Column alias use karke employee ka full name ek column me dikhao.
    *Hint: CONCAT() or || operator, AS alias.*
22. Products ko category ke andar price descending order me dikhao.
    *Hint: ORDER BY category, price DESC.*
23. Order_items jinka quantity 5 se zyada hai.
    *Hint: simple WHERE.*
24. Employees jinki salary exactly 55000, 57000 ya 65000 hai.
    *Hint: IN with a list.*
25. Customers ka naam aur signup_date, sirf 2021 ke baad wale.
    *Hint: WHERE signup_date > 'date'.*
26. Order_id aur order_date sabhi orders ke — order_date ke ascending order me.
    *Hint: ORDER BY ASC (default).*
27. Products jinka naam 'e' letter contain karta ho (kahin bhi).
    *Hint: LIKE '%e%'.*
28. NOT LIKE use karke wo employees dhoondo jinka last_name 'Singh' nahi hai.
    *Hint: NOT LIKE.*
29. LIMIT aur OFFSET use karke pagination simulate karo — page 2 (5 rows per page) products table par.
    *Hint: LIMIT 5 OFFSET 5.*
30. Salary column ko round karke 2 decimal places tak dikhao (already 2 decimal hai, isliye ek calculated column jaise salary/12 monthly salary nikaalo, rounded).
    *Hint: ROUND(salary/12, 2).*
31. Employees jinka job_title 'Executive' se end hota hai.
    *Hint: LIKE '%Executive'.*
32. Orders table se distinct status values nikaalo.
    *Hint: SELECT DISTINCT status.*

---

## Section 2: Aggregate Functions, GROUP BY, HAVING (30 Queries)

1. Har department ka total employee count nikaalo.
   *Hint: COUNT(*) + GROUP BY department_id.*
2. Har department ki average salary nikaalo.
   *Hint: AVG(salary) GROUP BY.*
3. Sabse zyada salary paane wale employee ki salary (MAX) nikaalo.
   *Hint: SELECT MAX(salary).*
4. Sabse kam price wala product category-wise nikaalo.
   *Hint: MIN(price) GROUP BY category.*
5. Har customer ne total kitne orders place kiye hain.
   *Hint: COUNT(order_id) GROUP BY customer_id.*
6. Har order ka total amount nikaalo (order_items se, quantity*unit_price sum).
   *Hint: SUM(quantity*unit_price) GROUP BY order_id.*
7. Sirf un departments ko dikhao jinme 3 se zyada employees hain.
   *Hint: HAVING COUNT(*) > 3.*
8. Sirf un customers ko dikhao jinke 2 se zyada orders hain.
   *Hint: HAVING COUNT(order_id) > 2.*
9. Har category ka total stock_quantity nikaalo.
   *Hint: SUM(stock_quantity) GROUP BY category.*
10. Har employee (sales wale) ne kitna total order value generate kiya — orders aur order_items join karke.
    *Hint: JOIN + SUM + GROUP BY employee_id.*
11. Har status (delivered/shipped/etc) ke total orders count karo.
    *Hint: COUNT(*) GROUP BY status.*
12. Har department ki minimum aur maximum salary ek saath nikaalo.
    *Hint: MIN(), MAX() dono saath GROUP BY me.*
13. Company ki total salary expense nikaalo (sabhi employees).
    *Hint: SUM(salary) without GROUP BY.*
14. Har category ka average price nikaalo, sirf un categories ko dikhao jinka average price 1000 se zyada hai.
    *Hint: AVG() + HAVING.*
15. Total kitne distinct customers ne ab tak order kiya hai.
    *Hint: COUNT(DISTINCT customer_id).*
16. Har manager ke under kitne employees report karte hain.
    *Hint: COUNT(*) GROUP BY manager_id.*
17. Saal-wise (order_date ka year) total orders count karo.
    *Hint: GROUP BY EXTRACT(YEAR FROM order_date).*
18. Month-wise total revenue nikaalo 2023 ke orders ka.
    *Hint: JOIN + GROUP BY EXTRACT(MONTH FROM order_date).*
19. Har department ka salary sum aur employee count dono ek query me.
    *Hint: SUM() + COUNT() together.*
20. Sirf un products ko dikhao jinki total quantity sold (order_items se) 10 se zyada hai.
    *Hint: SUM(quantity) HAVING > 10 GROUP BY product_id.*
21. COUNT(*) vs COUNT(column_name) ka difference dikhane wale do queries likho jab column me NULL ho.
    *Hint: manager_id column try karo, NULL rows skip hoti hain COUNT(column) me.*
22. Har country ke customers ka count nikaalo.
    *Hint: COUNT(*) GROUP BY country.*
23. Sabse jyada revenue dene wala customer nikaalo (JOIN + GROUP BY + ORDER BY + LIMIT).
    *Hint: combine SUM with ORDER BY DESC LIMIT 1.*
24. Har category ke products ka count aur average stock nikaalo.
    *Hint: COUNT(*), AVG(stock_quantity).*
25. GROUP BY multiple columns — department aur job_title ke combination se average salary nikaalo.
    *Hint: GROUP BY department_id, job_title.*
26. Har employee ke naam ke saath unke total orders handled (employee_id orders table me) count karo, even 0 wale employees bhi dikhao.
    *Hint: LEFT JOIN + GROUP BY, COUNT will show 0 automatically if written right.*
27. HAVING me AVG() ka use karke wo departments dikhao jinki avg salary 60000 se kam hai.
    *Hint: HAVING AVG(salary) < 60000.*
28. STRING_AGG use karke har department ke sabhi employee names ek comma-separated string me dikhao.
    *Hint: STRING_AGG(first_name, ', ') GROUP BY department_id.*
29. Har product category ka total sales revenue (order_items join products) nikaalo.
    *Hint: JOIN + SUM(quantity*unit_price) GROUP BY category.*
30. Variance ya standard deviation nikaalo employees ki salary ka.
    *Hint: VAR_POP(salary) ya STDDEV(salary).*
31. Cancelled orders ka percentage nikaalo total orders me se.
    *Hint: COUNT with FILTER clause or CASE inside SUM, divide by COUNT(*).*

---

## Section 3: JOINs — INNER, LEFT, RIGHT, FULL, SELF, CROSS (30 Queries)

1. Employees aur unke department names ek saath dikhao.
   *Hint: INNER JOIN employees-departments.*
2. Orders aur unke customer names dikhao.
   *Hint: INNER JOIN orders-customers.*
3. Sabhi departments dikhao chahe unme employee ho ya na ho.
   *Hint: LEFT JOIN departments -> employees.*
4. Sabhi employees dikhao unke department name ke saath, even agar department NULL ho.
   *Hint: LEFT JOIN employees -> departments.*
5. Wo departments dhoondo jinme koi employee assign nahi hai.
   *Hint: LEFT JOIN + WHERE employee_id IS NULL.*
6. Wo customers dhoondo jinhone kabhi order place nahi kiya.
   *Hint: LEFT JOIN customers-orders + IS NULL.*
7. Har order ke saath uske products ki list dikhao (order_items + products join).
   *Hint: INNER JOIN across 3 tables: orders, order_items, products.*
8. Employees ko unke managers ke naam ke saath dikhao (self join).
   *Hint: employees e1 JOIN employees e2 ON e1.manager_id = e2.employee_id.*
9. Har employee aur unke manager ka job_title dikhao.
   *Hint: self join + select job_title from both aliases.*
10. Full outer join karke dikhao — sabhi employees aur sabhi departments, chahe match ho ya na ho.
    *Hint: FULL OUTER JOIN.*
11. Products ka cross join customers ke saath karo (sirf samajhne ke liye row explosion dekhne).
    *Hint: CROSS JOIN, be careful ye bahut rows banayega.*
12. Order details dikhao jisme customer_name, employee_name (sales rep), product_name sab ek row me ho.
    *Hint: multiple INNER JOINs across orders, customers, employees, order_items, products.*
13. Har customer ka total order count dikhao, 0 orders wale customers bhi included ho.
    *Hint: LEFT JOIN + GROUP BY + COUNT.*
14. Wo products dhoondo jo kabhi order nahi hue.
    *Hint: LEFT JOIN products-order_items + IS NULL.*
15. Employees aur unke department location dikhao sirf Pune location wale.
    *Hint: INNER JOIN + WHERE location = 'Pune'.*
16. Har department ke sabse zyada paid employee ka naam dikhao (JOIN + subquery ya window function combine).
    *Hint: JOIN with a subquery finding MAX salary per department.*
17. Un orders ko dikhao jinke items me 'Electronics' category ka koi product hai.
    *Hint: JOIN orders-order_items-products + WHERE category.*
18. RIGHT JOIN use karke employees aur departments ko jodo (RIGHT JOIN departments side se).
    *Hint: employees RIGHT JOIN departments.*
19. Manager aur unke direct reports ka count self-join + group by se nikaalo.
    *Hint: self join + GROUP BY manager name.*
20. Customers ka city aur unke total spend (order_items se calculate) dikhao.
    *Hint: 3-table JOIN + SUM + GROUP BY.*
21. Un employees ko dikhao jo kisi bhi order me sales rep nahi bane (never handled an order).
    *Hint: LEFT JOIN employees-orders + IS NULL.*
22. Products jo kabhi ek saath (same order me) order huye ho — pair combination dikhane ki koshish karo (self join on order_items via order_id).
    *Hint: order_items oi1 JOIN order_items oi2 ON oi1.order_id = oi2.order_id AND oi1.product_id < oi2.product_id.*
23. Har order ke total item count aur customer name dikhao.
    *Hint: JOIN + COUNT + GROUP BY.*
24. Department location aur us department ke total salary expense ek saath dikhao.
    *Hint: JOIN + SUM + GROUP BY.*
25. USING clause use karke ek JOIN likho (ON ki jagah).
    *Hint: JOIN departments USING(department_id).*
26. Wo employees dikhao jinke manager ka department alag hai unse (rare case check, cross-department manager).
    *Hint: self join + WHERE e1.department_id <> e2.department_id.*
27. Multiple LEFT JOINs use karke ek report banao: customer_name, order_id, order_date, product_name — customers jinke koi order na ho unko bhi NULL ke saath dikhao.
    *Hint: customers LEFT JOIN orders LEFT JOIN order_items LEFT JOIN products.*
28. Har product category ka top-selling product (quantity ke basis par) dikhane ki koshish JOIN + subquery se karo.
    *Hint: JOIN + GROUP BY + subquery for max.*
29. Employees ki list jinka department 'Sales' hai aur unhone kam se kam ek order handle kiya hai.
    *Hint: INNER JOIN employees-departments-orders + DISTINCT.*
30. Ek query likho jo dikhaye kaunse customers ne sirf 'cancelled' status wale orders hi place kiye hain (koi aur status nahi).
    *Hint: JOIN + GROUP BY + HAVING with conditional aggregation (COUNT with FILTER / CASE).*

---

## Section 4: Subqueries — Scalar, Correlated, IN/EXISTS/ANY/ALL (30 Queries)

1. Un employees ko dikhao jinki salary company ki average salary se zyada hai.
   *Hint: WHERE salary > (SELECT AVG(salary) FROM employees).*
2. Sabse zyada order karne wale customer ka naam nikaalo (subquery in FROM ya WHERE).
   *Hint: nested subquery with MAX(count).*
3. Har department me sabse zyada salary paane wale employee ko dikhao (correlated subquery).
   *Hint: WHERE salary = (SELECT MAX(salary) FROM employees e2 WHERE e2.department_id = e1.department_id).*
4. Wo products dikhao jinki price sabhi products ke average price se zyada hai.
   *Hint: scalar subquery in WHERE.*
5. Wo customers dikhao jinhone kam se kam ek order place kiya ho (IN version).
   *Hint: WHERE customer_id IN (SELECT customer_id FROM orders).*
6. Same result EXISTS ka use karke likho.
   *Hint: WHERE EXISTS (SELECT 1 FROM orders WHERE orders.customer_id = customers.customer_id).*
7. Wo customers dikhao jinhone kabhi order nahi kiya (NOT EXISTS version).
   *Hint: NOT EXISTS.*
8. Same NOT IN se try karo aur socho NULL values se kya farak padega.
   *Hint: NOT IN with NULLs can return no rows — careful case.*
9. Har order ka total (subquery) uske sath order_id dikhao (correlated scalar subquery in SELECT).
   *Hint: SELECT order_id, (SELECT SUM(...) FROM order_items WHERE order_id = o.order_id) AS total.*
10. Products jinki price ANY sales team member ki (kisi bhi) monthly salary se kam hai.
    *Hint: WHERE price < ANY (SELECT salary/12 FROM employees).*
11. Products jinki price ALL sales employees ki monthly salary se kam hai.
    *Hint: WHERE price < ALL (subquery).*
12. Second highest salary wale employee ko subquery se nikaalo.
    *Hint: MAX(salary) WHERE salary < (SELECT MAX(salary) FROM employees).*
13. Har department ka naam aur us department ke total employees (subquery in SELECT) dikhao.
    *Hint: correlated subquery counting employees per department.*
14. Customers jinka total spend, average customer spend se zyada hai.
    *Hint: subquery calculating each customer's total, compare with overall avg (may need CTE too).*
15. Un orders ko dikhao jinme sabse mehenga product order hua ho (subquery for MAX price product_id).
    *Hint: WHERE product_id = (SELECT product_id FROM products ORDER BY price DESC LIMIT 1).*
16. Employees jinka koi bhi subordinate (report) nahi hai.
    *Hint: WHERE employee_id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL).*
17. Wo departments dikhao jinki average salary, 'Engineering' department ki average salary se zyada hai.
    *Hint: subquery calculating Engineering avg, compare in HAVING.*
18. Sabse purana order kis customer ka tha, subquery se nikaalo.
    *Hint: WHERE order_date = (SELECT MIN(order_date) FROM orders).*
19. Har product ke liye batao ki uska stock, us category ke average stock se kam hai ya zyada (correlated subquery).
    *Hint: correlated subquery per category avg.*
20. Customers jinhone 'Electronics' category ka koi product order kiya ho, EXISTS use karke.
    *Hint: nested EXISTS across orders, order_items, products.*
21. Employees jinki salary, unke department ki average salary se kam hai.
    *Hint: correlated subquery WHERE salary < (SELECT AVG(salary) ... same dept).*
22. Sabse zyada quantity me becha gaya product subquery se nikaalo.
    *Hint: subquery grouping SUM(quantity), then ORDER + LIMIT wrap or MAX comparison.*
23. Wo orders dikhao jinka total amount, sabhi orders ke average order amount se kam hai.
    *Hint: subquery for avg order total (needs pre-aggregation), then compare.*
24. IN clause ka use karke wo employees dhoondo jo 'Sales' ya 'Marketing' department me hain (subquery for department_id).
    *Hint: WHERE department_id IN (SELECT department_id FROM departments WHERE department_name IN (...)).*
25. Nested subquery (subquery ke andar subquery) likho — jaise: highest paid employee ke department ka naam nikaalo.
    *Hint: two levels of subquery.*
26. Wo customers dikhao jinke sabhi orders 'delivered' status ke hain (no other status) — NOT EXISTS approach.
    *Hint: NOT EXISTS (SELECT 1 FROM orders WHERE customer_id = c.customer_id AND status <> 'delivered').*
27. Correlated subquery se har employee ke against unke department ka highest salary dikhao as a separate column.
    *Hint: SELECT ..., (SELECT MAX(salary) FROM employees e2 WHERE e2.department_id = e1.department_id) in SELECT list.*
28. Products jinka stock_quantity, sabhi products ke minimum stock se zyada hai lekin maximum se kam.
    *Hint: combine two scalar subqueries with BETWEEN or AND.*
29. Subquery in FROM clause (derived table) use karke har department ka avg salary aur employee count ek derived table se nikaalo, phir bahar filter lagao.
    *Hint: SELECT * FROM (SELECT department_id, AVG(salary) ... GROUP BY) sub WHERE ...*
30. Wo employees dikhao jinke naam customers table ke kisi bhi customer_name se match karte hain (cross-table correlated check, practice only).
    *Hint: WHERE first_name IN (SELECT customer_name FROM customers) — likely returns 0 rows, just for syntax practice.*

---

## Section 5: Window Functions (30 Queries)

1. Har employee ki salary ke saath, unke department ke andar rank dikhao (salary descending).
   *Hint: RANK() OVER (PARTITION BY department_id ORDER BY salary DESC).*
2. Same rank DENSE_RANK() se nikaalo aur difference samjho.
   *Hint: DENSE_RANK() vs RANK() — ties ka gap.*
3. ROW_NUMBER() use karke har department ke employees ko number do.
   *Hint: ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC).*
4. Har department ka top 2 highest paid employee nikaalo (window function + filter in outer query).
   *Hint: wrap ROW_NUMBER in subquery/CTE, WHERE rn <= 2.*
5. Har employee ki salary ke saath company-wide overall average salary bhi ek column me dikhao.
   *Hint: AVG(salary) OVER () — no partition.*
6. Har employee ki salary ke saath unke department ki average salary dikhao (bina GROUP BY collapse kiye).
   *Hint: AVG(salary) OVER (PARTITION BY department_id).*
7. Running total (cumulative sum) of order amounts by order_date nikaalo.
   *Hint: SUM(...) OVER (ORDER BY order_date).*
8. Har customer ke orders ka running count date ke order me nikaalo.
   *Hint: COUNT(*) OVER (PARTITION BY customer_id ORDER BY order_date).*
9. LAG() use karke har employee ki salary ko unse pehle wale (order by hire_date) employee ki salary se compare karo.
   *Hint: LAG(salary) OVER (ORDER BY hire_date).*
10. LEAD() use karke agle employee (by hire_date) ki salary dikhao current row ke sath.
    *Hint: LEAD(salary) OVER (ORDER BY hire_date).*
11. Har order ke total amount ke sath, previous order ka amount bhi (LAG) dikhao same customer ke liye.
    *Hint: PARTITION BY customer_id, LAG(total_amount) OVER (ORDER BY order_date).*
12. NTILE(4) use karke employees ko salary ke basis par 4 buckets/quartiles me baato.
    *Hint: NTILE(4) OVER (ORDER BY salary).*
13. FIRST_VALUE() use karke har department ka highest paid employee ka naam har row me dikhao.
    *Hint: FIRST_VALUE(first_name) OVER (PARTITION BY department_id ORDER BY salary DESC).*
14. LAST_VALUE() use karke same karo (frame clause ka dhyaan rakhna padega).
    *Hint: LAST_VALUE needs explicit frame: ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.*
15. Har product category me price ke basis par rank do aur sirf rank 1 wale products dikhao.
    *Hint: RANK() OVER (PARTITION BY category ORDER BY price DESC) wrapped in subquery.*
16. Moving average nikaalo order amounts ka (last 3 orders ka average, order_date order me).
    *Hint: AVG(...) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW).*
17. Har employee ki salary ka percentage total department salary me se (PERCENT_RANK ya manual ratio).
    *Hint: salary / SUM(salary) OVER (PARTITION BY department_id).*
18. CUME_DIST() use karke dikhao har employee kis percentile me aata hai salary ke hisaab se.
    *Hint: CUME_DIST() OVER (ORDER BY salary).*
19. Har customer ka sabse latest order date window function se (bina GROUP BY collapse kiye pura row dikhana hai) nikaalo.
    *Hint: MAX(order_date) OVER (PARTITION BY customer_id).*
20. Employees ko unke hire_date ke basis par overall (poori company me) rank do.
    *Hint: RANK() OVER (ORDER BY hire_date).*
21. Har department ke andar employees ki salary difference adjacent row se (LAG - current) nikaalo.
    *Hint: salary - LAG(salary) OVER (PARTITION BY department_id ORDER BY salary).*
22. PERCENT_RANK() use karke products ko price ke basis par percentile rank do.
    *Hint: PERCENT_RANK() OVER (ORDER BY price).*
23. Har month ke total revenue ke saath previous month ka revenue bhi dikhao (LAG on aggregated monthly data — CTE + window combine karna padega).
    *Hint: build monthly totals in a CTE first, then LAG() OVER (ORDER BY month).*
24. Har order_item row ke saath, us order ka total amount bhi (window SUM without collapsing rows) dikhao.
    *Hint: SUM(quantity*unit_price) OVER (PARTITION BY order_id).*
25. RANK() vs ROW_NUMBER() ka difference dikhane ke liye ek query likho jaha do employees ki salary same ho (data me match dhoondo ya socho).
    *Hint: compare tie-handling — check if any salaries repeat, or reason about it conceptually.*
26. Har department ke second-highest paid employee ko DENSE_RANK() se nikaalo.
    *Hint: DENSE_RANK() = 2 filter in outer query.*
27. Top 3 customers by total spend nikaalo window function (RANK) use karke, bina simple ORDER BY LIMIT ke.
    *Hint: aggregate total spend in CTE, then RANK() OVER (ORDER BY total DESC), filter rank<=3.*
28. Har employee ki salary ka difference department ke MAX salary se (window MAX use karke, non-correlated subquery ki jagah).
    *Hint: MAX(salary) OVER (PARTITION BY department_id) - salary.*
29. Order_items ko unke order ke andar quantity ke basis par rank do.
    *Hint: RANK() OVER (PARTITION BY order_id ORDER BY quantity DESC).*
30. Ek query likho jisme window function ka result ek CTE me nikal ke phir outer query me filter/order kiya gaya ho (real interview pattern).
    *Hint: WITH ranked AS (SELECT ..., RANK() OVER (...) AS rnk FROM ...) SELECT * FROM ranked WHERE rnk = 1.*

---

## Section 6: String, Date, and Conditional (CASE) Functions (30 Queries)

1. Employee ka full name UPPER case me dikhao.
   *Hint: UPPER(first_name || ' ' || last_name).*
2. Customer names ko LOWER case me convert karo.
   *Hint: LOWER(customer_name).*
3. First_name ka sirf pehla 3 letters nikaalo.
   *Hint: LEFT(first_name, 3) ya SUBSTRING.*
4. Last_name ki length (kitne characters) nikaalo.
   *Hint: LENGTH(last_name).*
5. Product_name ke aage aur peeche ke spaces trim karo (agar hote to).
   *Hint: TRIM(product_name) — for practice even if no spaces exist.*
6. CASE statement use karke salary ko 'Low', 'Medium', 'High' categories me classify karo.
   *Hint: CASE WHEN salary < 50000 THEN 'Low' WHEN ... END.*
7. Order status ke basis par ek human-readable label banao CASE se ('placed' -> 'Order Received' etc).
   *Hint: CASE WHEN status = 'placed' THEN ... END AS status_label.*
8. Employee hire_date se aaj tak kitne saal ho gaye (tenure in years) nikaalo.
   *Hint: EXTRACT(YEAR FROM AGE(CURRENT_DATE, hire_date)).*
9. Order_date se sirf month name nikaalo (January, February etc).
   *Hint: TO_CHAR(order_date, 'Month').*
10. Order_date ko 'DD-MM-YYYY' format me dikhao.
    *Hint: TO_CHAR(order_date, 'DD-MM-YYYY').*
11. Current date aur employee ke hire_date ke beech ka difference days me nikaalo.
    *Hint: CURRENT_DATE - hire_date.*
12. REPLACE function use karke kisi product_name ke andar ek word replace karo (jaise 'Desk' ko 'Table').
    *Hint: REPLACE(product_name, 'Desk', 'Table').*
13. CONCAT ya || operator se customer ka naam aur city ek column me combine karo (comma se separate).
    *Hint: customer_name || ', ' || city.*
14. POSITION function use karke check karo product_name me 'a' letter kaha se start hota hai.
    *Hint: POSITION('a' IN product_name).*
15. Employees ka naam reverse karke dikhao.
    *Hint: REVERSE(first_name).*
16. Har order ke liye CASE se batao ki wo 'Recent' hai (last 90 din) ya 'Old'.
    *Hint: CASE WHEN order_date > CURRENT_DATE - INTERVAL '90 days' THEN 'Recent' ELSE 'Old' END.*
17. INITCAP function se product_name ko proper case me convert karo.
    *Hint: INITCAP(product_name).*
18. Nested CASE statement banao — salary range + department dono ke basis par ek label do.
    *Hint: CASE WHEN department_id = 1 THEN (CASE WHEN salary > ... THEN ... END) END.*
19. Har order_date se sirf weekday name (Monday, Tuesday etc) nikaalo.
    *Hint: TO_CHAR(order_date, 'Day').*
20. DATE_TRUNC use karke order_date ko month ke start tak truncate karo.
    *Hint: DATE_TRUNC('month', order_date).*
21. COALESCE use karke manager_id NULL ho to 'No Manager' text dikhao (numeric column ke liye alag approach: COALESCE with CAST).
    *Hint: COALESCE(manager_id::text, 'No Manager').*
22. NULLIF use karke ek scenario dikhao jaha specific value ko NULL treat karna ho (jaise stock_quantity = 0 ko NULL treat karo).
    *Hint: NULLIF(stock_quantity, 0).*
23. String concatenation se ek "greeting" column banao: 'Hello, <first_name>!'.
    *Hint: 'Hello, ' || first_name || '!'.*
24. SPLIT_PART use karke email jaisa koi string tod ke dikhao (agar email column hota to; abhi customer_name ko space se split karke try karo).
    *Hint: SPLIT_PART(customer_name, ' ', 1).*
25. CASE ke saath ek query banao jo product ko 'In Stock', 'Low Stock' (<50), 'Out of Stock' (0) categorize kare.
    *Hint: CASE WHEN stock_quantity = 0 THEN ... WHEN stock_quantity < 50 THEN ... ELSE ... END.*
26. AGE() function use karke do employees ke hire_date ke beech ka gap nikaalo (kisi bhi 2 specific employees ke liye).
    *Hint: AGE(date1, date2).*
27. TO_DATE aur TO_CHAR ka combined use karke ek text string ko date me convert karke wapas format karo.
    *Hint: TO_CHAR(TO_DATE('2023-05-01','YYYY-MM-DD'), 'Mon DD, YYYY').*
28. CASE statement se order ka priority decide karo based on total amount (order_items se JOIN karke): >5000 'High Priority', else 'Normal'.
    *Hint: JOIN + SUM + CASE in outer query or HAVING equivalent.*
29. String ki length check karke un employees ko dikhao jinka first_name 5 characters se chota hai.
    *Hint: WHERE LENGTH(first_name) < 5.*
30. Multiple string functions combine karke ek "display code" banao: first 2 letters of department_name + employee_id (jaise 'EN101').
    *Hint: LEFT(department_name, 2) || employee_id.*

---

## Section 7: CTEs & Set Operations (UNION, INTERSECT, EXCEPT) (30 Queries)

1. CTE bana ke har department ki average salary nikaalo, phir usse filter karo jinki avg 60000 se zyada hai.
   *Hint: WITH dept_avg AS (...) SELECT * FROM dept_avg WHERE avg_salary > 60000.*
2. CTE se pehle har customer ka total spend nikaalo, phir top 3 customers filter karo.
   *Hint: WITH customer_totals AS (...) SELECT ... ORDER BY total DESC LIMIT 3.*
3. Do queries ka UNION karo: high-salary employees (Engineering) aur high-salary employees (Sales) ko combine karo (samjhne ke liye, chahe overlap na ho).
   *Hint: SELECT ... UNION SELECT ....*
4. UNION ALL use karke same karo aur duplicate handling ka difference samjho.
   *Hint: UNION removes duplicates, UNION ALL doesn't.*
5. INTERSECT use karke wo employee_ids nikaalo jo dono conditions satisfy karte hain: salary > 50000 AND department Engineering.
   *Hint: two SELECT employee_id queries with INTERSECT (though a simple AND would also work — do it via set operation for practice).*
6. EXCEPT use karke wo customers dhoondo jinhone order kiya hai lekin 'delivered' status wala order nahi.
   *Hint: (SELECT customer_id FROM orders) EXCEPT (SELECT customer_id FROM orders WHERE status='delivered').*
7. Recursive CTE bana ke employee hierarchy dikhao — ek manager se shuru karke unke sabhi reports (direct + indirect) nikaalo.
   *Hint: WITH RECURSIVE emp_tree AS (base case UNION ALL recursive case JOIN employees ON manager_id).*
8. Recursive CTE se har employee ka "level" (kितने level neeche hai top manager se) nikaalo.
   *Hint: recursive CTE with a level counter column, +1 each recursion.*
9. CTE me monthly revenue calculate karo, phir outer query me month-over-month growth (LAG window function combine) nikaalo.
   *Hint: WITH monthly AS (GROUP BY month) SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) FROM monthly.*
10. Multiple CTEs (ek se zyada WITH clauses) use karke: pehle CTE se dept avg salary, dusre CTE se company avg, phir compare karo.
    *Hint: WITH cte1 AS (...), cte2 AS (...) SELECT ... FROM cte1, cte2 WHERE ...*
11. CTE use karke top-selling product per category nikaalo (window function ROW_NUMBER combine karke).
    *Hint: WITH ranked AS (SELECT ..., ROW_NUMBER() OVER (PARTITION BY category ORDER BY total_qty DESC) FROM ...) SELECT * FROM ranked WHERE rn=1.*
12. CTE se un employees ki list banao jinki salary company average se zyada hai, phir unka department bhi JOIN karke dikhao.
    *Hint: WITH high_earners AS (...) SELECT ... JOIN departments.*
13. UNION use karke ek combined "contact list" banao — employees ke naam + customers ke naam ek hi column me (dono alag tables se).
    *Hint: SELECT first_name AS name FROM employees UNION SELECT customer_name FROM customers.*
14. EXCEPT use karke wo products dhoondo jo kabhi order nahi hue (as an alternative to LEFT JOIN approach).
    *Hint: (SELECT product_id FROM products) EXCEPT (SELECT product_id FROM order_items).*
15. INTERSECT se wo customer_ids nikaalo jinhone 2023 ke Q1 (Jan-Mar) aur Q2 (Apr-Jun) dono me order kiya ho.
    *Hint: two date-range filtered SELECT customer_id queries with INTERSECT.*
16. CTE bana ke ek "sales summary" table banao (employee_id, total_orders, total_revenue), phir usse rank karke top sales performer nikaalo.
    *Hint: WITH sales_summary AS (JOIN+GROUP BY) SELECT ... ORDER BY total_revenue DESC LIMIT 1.*
17. Recursive CTE se ek number series generate karo 1 se 10 tak (practice ke liye, table ke bina).
    *Hint: WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 10) SELECT * FROM nums.*
18. CTE ke andar CASE statement combine karke employees ko salary band ke saath ek reusable temp result banao.
    *Hint: WITH banded AS (SELECT *, CASE WHEN ... END AS band FROM employees) SELECT band, COUNT(*) FROM banded GROUP BY band.*
19. Do CTEs se department-wise total salary aur department-wise employee count nikaal ke JOIN karo ek final report ke liye.
    *Hint: WITH totals AS (...), counts AS (...) SELECT ... FROM totals JOIN counts USING(department_id).*
20. CTE use karke customer churn jaisa analysis karo — jinke last order ko 60+ din ho gaye.
    *Hint: WITH last_orders AS (MAX(order_date) GROUP BY customer_id) SELECT * FROM last_orders WHERE last_order_date < CURRENT_DATE - INTERVAL '60 days'.*
21. UNION ALL se do alag status ('cancelled' aur 'placed') wale orders ko ek result me combine karo with a label column indicating which group.
    *Hint: SELECT *, 'A' as grp FROM orders WHERE status='cancelled' UNION ALL SELECT *, 'B' FROM orders WHERE status='placed'.*
22. CTE se pehle order_items ka total per order nikaalo, phir orders table se JOIN karke un orders ko dhoondo jinka total average se kam hai.
    *Hint: WITH order_totals AS (...) SELECT * FROM order_totals WHERE total < (SELECT AVG(total) FROM order_totals).*
23. Recursive CTE se department hierarchy jaisa kuch simulate karo (agar departments ke andar sub-departments hote — conceptually socho aur simple recursive query likho employees ke manager chain par).
    *Hint: reuse the employee hierarchy recursive CTE, trace one specific employee up to top manager.*
24. CTE + window function combine karke har department ke bottom 1 (lowest paid) employee ko nikaalo.
    *Hint: WITH ranked AS (RANK() OVER (PARTITION BY department_id ORDER BY salary ASC)) SELECT * FROM ranked WHERE rnk=1.*
25. Set operation (EXCEPT) se wo departments dhoondo jinme koi bhi employee ki salary 100000 se zyada nahi hai (versus wo jinme hai).
    *Hint: (SELECT department_id FROM departments) EXCEPT (SELECT department_id FROM employees WHERE salary > 100000).*
26. CTE se ek "yearly summary" banao (total orders, total revenue, distinct customers per year), aur final result ko year ke ascending order me dikhao.
    *Hint: WITH yearly AS (GROUP BY EXTRACT(YEAR...)) SELECT * FROM yearly ORDER BY year.*
27. INTERSECT ka use karke check karo kaunse product_ids dono 'Electronics' category me hain aur kam se kam ek baar order bhi hue hain.
    *Hint: (SELECT product_id FROM products WHERE category='Electronics') INTERSECT (SELECT product_id FROM order_items).*
28. Nested CTE (ek CTE dusre CTE ko reference kare) bana ke multi-step aggregation karo — jaise pehle order totals, phir customer-level totals, phir top customer.
    *Hint: WITH step1 AS (...), step2 AS (SELECT ... FROM step1 GROUP BY customer_id) SELECT * FROM step2 ORDER BY ... LIMIT 1.*
29. UNION se ek "all-time high" report banao: highest salary employee row aur highest price product row ko ek generic (label, name, value) format me combine karo.
    *Hint: SELECT 'Employee' as type, first_name as name, salary as value FROM employees ORDER BY salary DESC LIMIT 1 UNION SELECT 'Product', product_name, price FROM products ORDER BY price DESC LIMIT 1 (union each subquery carefully with parentheses).*
30. Recursive CTE se factorial ya Fibonacci jaisa kuch generate karne ki practice karo (pure SQL logic building ke liye, table se independent).
    *Hint: WITH RECURSIVE fib(a,b) AS (SELECT 0,1 UNION ALL SELECT b, a+b FROM fib WHERE b < 100) SELECT a FROM fib.*

---

### Practice Tips
- Har query likhne se pehle socho: **kaunsa clause pehle likhna hai vs execute kis order me hoga** (SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT — likhne ka order, execution order alag hai: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT).
- Window functions ke liye hamesha socho: PARTITION BY (grouping ke jaisa) aur ORDER BY (ranking/running calc ke liye) alag roles play karte hain.
- CTEs ko complex query ko readable banane ke liye use karo — interview me bhi ye clean approach dikhta hai.
- Agar EXPLAIN ANALYZE try karna ho kisi query par to woh bhi ek achi practice hai performance samajhne ke liye.

Total: **~210 queries across 7 sections.** Attempt karke jo stuck ho wahi mujhe bata dena, main solution/explanation de dunga.