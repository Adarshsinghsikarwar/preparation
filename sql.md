1 . if you want to see how many database are there in your sql then use \l.
2 . \c new_db  . like this we can connect with database with terminal
3 . create table student (
 name char(40),
 grade INT,
);
4 insert into student (name , grade)
values ("adarsh",12)

5. select* from students; // this how can we select all element 
6 select name from students where age = 23; condition in selection

7. update students 
set age = 23           \\ this is how can we update value 
where name = 'Akarsh';

8.delete from students   
where name = 'Anjali';     // this how can we delete value

9. create table number(
  id serial ,
  age smallInt,     // these are some datatype in sql
  price numeric(8,2),
  rating real
);

10. create table strings(
  code char(5),
  email varchar(100),   // these are some string datatype 
  bio text
);

11. s_active boolean

12. create table random(
 ID int primary key,
 name varchar(100) not null,   // these are some constraint in sql
 email text unique,
 created_at date default now(),
 age int check(age > 18)
 
);

13. create table random(
 ID serial primary key,
 name varchar(100) not null,
 email text unique not null,  // we can apply two or more contraint in one column
 created_at date default now(),
 age int check(age > 18)
);

14. select last_value from products_product_id_seq;
select setval('products_product_id_seq',(select max(product_id) from products)); // when are we using serial .
                                                                                  If once we set some value in id and , second time we are not given id , it will be fill by
                                                                                  serial. then it will be give the error, for prevent the error , i have to do this. 

15. sku_code char(8) unique not null (char_length (sku_code) = 8)

16. select category from products Group by category; //these is how we do group by 

17. select category,count(*)from products
Group by category                         // having cluase with group by
having count(*) > 1;


18. select * from products
order by price ;           //this is how we use order by

19. select * from products    
order by price desc;        // this is how use order by in desc order.


20. select * from products limit 3;  // this is how use limit in sql.


21. select name as item_name, price as item_price from products;  // use of AS cluase

22. select distinct category from products;   // use of disntict 


          // CLAUSES WITH OPERATORS

// comparsion operator (= , != , < , > , <= , >=)
// Range operator ( BETWEEN)
// set( IN)
// Pattern ( LIKE)
// Logical ( AND , OR ,NOT)
// NULL and NOT NULL

23. select * from products
where price between 400 and 1000;  // use of between 


24.  select * from products
where category in('Electronics','Home & Kitchen','Fitness');   // IN for multiple condition

25.select * from products
where sku_code like 'W%';  // use of like clause 

26. select * from products
where sku_code like '%123%'; // another use of like clause 


27. select * from products
where sku_code like '_B%';  // this is another of like clause

         // AGGEGATION FUNCTION

           count ()   , AVG()
           sum()   , MIN()  , MAX()

  
28.  select count(product_id) from products;   // use of count 
 
29. select sum(price) from products where category = 'Electronics';  // use of sum 

    //  subQuery in SQL

30. select name, price from products
where price = (select min(price) from products);    // this is how we use subQuery

           // String Function in SQL

31. select lower(name) from products;

32. select upper(name) from products;

33. select length(sku_code) from products;

34. select substring('Brother in arms',1,7);

35. select left(sku_code,3) from products;

36. select right(sku_code,3) from products;

37. select concat(name, ,category) from products;

38. select trim('        brother       ');

39. select replace(sku_code , left(sku_code,2)) from products;

40 . for see description we have to this command \d students;


      // ALTER TABLE IN SQL

41. Alter table students
Add column email varchar(100);

42.alter table students
drop column email;

43. alter table students
rename column name to full_name;

44. alter table students
alter column age type smallint;         // this how can we change the datatype 


45. alter table students
alter column age set default  18;

46. alter table students
alter column age drop default;

47. alter table students
add constraint age_check check(age >= 0);

48. alter table students
drop constraint age_check;

49. alter table students
rename to school_students;


50. select name price,
case when (price > 1000) then 'Expensive'
        when (price  between 500 and 1000 ) then 'Moderate'
        else 'Cheap'
end as price_tag from products;


51.update products
set price_tag =
case when price > 1000 then ' Expensive'
     when price between 500 and 1000 then 'Moderate'
	 else 'Cheap'
end; 


   // RelationShips
  type Of RelationShips.

  1.One to One (1:1)
  2.One to many(1:N) most common
  3.Many-to-Many (M:N)


   // this is how to create foreign key in sql

52. alter table student_profile
add constraint fk_student_id
foreign key (student_id)
references students(student_id);


  // this is how we can apply join in ONE to ONE RelationShip

53. select 
  s.student_id,
  s.name,
  sp.address,
  sp.age,
  sp.phone
from students s
join student_profile sp
on s.student_id = sp.student_id;


 // this is how can we apply ONE to many relationship
  
 54. create table students1(
   student_id serial primary key,
   name varchar(100) not null
);

55. create table marks(
  mark_id serial primary key,
  student_id int,
  subject varchar(50),
  marks int,
  foreign key (student_id) references students1(student_id)
  );
insert into students1(name)
values ('Akarsh Vyas'), ('Simran Mehta'),('Mohan Gupta');

select * from students1;

56. insert into marks (student_id, subject,marks)
values 

(1,'English',85),
(1,'Math',89),
(1,'Science',92),

(2,'English',80),
(2,'Math',75),
(2,'Science',78),

(3,'English',72),
(3,'Math',79),
(3,'Science',74);

 # JOINS

1. Inner Join = return only matching in both table

2. left Join = return all rows from the left table , even if there 's no match in right table

3. right join = return all row from the right table , even if there's no match 
                      there's no match in the right table

4. full join = return all rows from both tables , fills 
                   Null for missing matches

5. cross Join = Return cartesian Product (every combination)

 
57. select * from students s join marks m
on s.student_id = m.student_id;


58. select s.name,m.subject,m.marks from students s join marks m
on s.student_id = m.student_id;

59. select s.name,m.subject,m.marks from students s join marks m
on s.student_id = m.student_id
where name = 'Simran Mehta';

60. select s.name,m.subject,m.marks from students s left  join marks m
on s.student_id = m.student_id
where name = 'Simran Mehta';

61. select s.name,m.subject,m.marks from students s right join marks m
on s.student_id = m.student_id;


62. create table products(
     product_id int primary key,
	 product_name varchar(100),
	 category text,
	 price numeric(10,2),
	 stock_quantity int,
	 is_available boolean,
	 added_on date
);

create table orders(
    order_id int primary key,
	product_id int,
	quantity int,
	order_date date,
	customer_name varchar(50),
	payment_method varchar(50),
	constraint fk_product
	     foreign key (product_id)
		 references products(product_id)
		 on delete cascade --this mean if something delete from one table it will reflect other table
);
63.  select o.order_id, o.customer_name, p.product_name , p.price  
from orders o inner join products p
on o.product_id = p.product_id;

64. select p.product_name , o.order_id
from products p left join orders o
on o.product_id = p.product_id;

65.select o.order_id , p.product_name,p.category
from orders o
join products p on o.product_id = p.product_id
where p.category = 'Electronic';

66.  select o.order_id , p.product_id , p.price
from orders o
join products p on o.product_id = p.product_id
order by p.price desc;

67 . select p.product_name, count(o.order_id) as total_orders
from products p
left join orders o on p.product_id = o.product_id
group by p.product_name;

68 . select p.product_name , sum (o.quantity * p.price) as revenue
from products p
join orders o on p.product_id = o.product_id
group by p.product_name
having sum (o.quantity * p.price) > 2000;

69. select distinct o.customer_name
from orders o
join products p on o.product_id = p.product_id
where p.category = 'Fitness';


 // Many To Many RelationShip 

70.create table students(
   student_id int primary key,
   student_name varchar(100)
);

71.  insert into students (student_id , student_name) values
(1,'Akarsh'),
(2,'Simran'),
(3,'Mohan');

72. create table courses(
  course_id int primary key,
  course_name varchar(100)
);

74. insert into courses (course_id , course_name) values
(101,'Pyhton'),
(102,'SQL'),
(103,'Power BI');

75. create table student_courses(
   student_id int,
   course_id int,
   primary key (student_id , course_id),
   foreign key (student_id) references students(student_id),
   foreign key (course_id) references courses(course_id)
);

76.insert into student_courses(student_id,course_id) values
(1,101); --Akarsh -> Python
(1,102); -- Akarsh -> SQL
(2,103); --Simran -> Python
(2,103); --Simran -> Power BI
(3,102); -- Rohan -> SQL

77. select 
 s.student_name,
 c.course_name
 from 
 student_courses sc 
 join students s on sc.student_id = s.student_id
 join courses c on sc.course_id = c.course_id;


78.  select 
   c.course_name
 from
   student_courses sc
 join students s on sc.student_id = s.student_id
 join courses c on sc.course_id = c.course_id
 where
    s.student_name = 'Simran';


79. current_date - return today date

80. current_time - return the current time without timezone
81.current_timestamp - return date - time with timezone
82 now - alias for current_ timestamp
83.timeOfDay - return current date & date as text
 
	

