1. Basic Queries (15)

   1. Find all users - await userModel.find();
   2. Find users from Delhi - await userModel.find({city : "Delhi"});
   3. Find users with age > 25 - await userModel.find({ age: { $gt: 25 } });
   4. Find users with salary < 60000 - await userModel.find({ salary: { $lt: 60000 } });
   5. Find active users - await userModel.find({ isActive: true });
   6. Find users with name "Amit Sharma" - await userModel.find({ name: "Amit Sharma" });
   7. Find users with age between 20 and 30 - await userModel.find({ age: { $gt: 20, $lt: 30 } });
   8. Find users not from Mumbai - await userModel.find({ city: { $ne: "Mumbia" } });
   9. Find users with salary >= 50000 - await userModel.find({ salary: { $gte: 50000 } })
   10. Find users created after 2024 - await userModel.find({ createAt: { $gt: "2024-01-01" } });
   11. Find users with no orders - await userModel.find({ orders: { $size: 0 } });
   12. Find users with exactly 2 orders - await userModel.find({ orders: { $size: 2 } });
   13. Find users whose email contains "gmail" - await userModel.find({ email: /gmail/ });
   14. Find users with age != 25 - await userModel.find({ age: { $ne: 25 } });
   15. Find users from Delhi and active - await userModel.find({ city: "Delhi", isActive: true });

2. Comparison Operators (15)
   $gt → age > 25 - await userModel.find({ age: { $gt: 25 } });
    $lt → salary < 60000 - await userModel.find({ salary: { $lt: 60000 } });
    $gte → salary >= 50000 - await userModel.find({ salary: { $gte: 25 } });
    $lte → age <= 30 - await userModel.find({ age: { $lte: 30 } });
    $eq → city = Delhi - await userModel.find({ city : {$eq : "Delhi"}});
   $ne → city != Delhi - await userModel.find({ city: { $ne: "Delhi" } });
    $in → city in ["Delhi", "Mumbai"] - await userModel.find({ city: { $in: ["Mumbai", "Delhi"] } });
   $nin → exclude Bangalore - await userModel.find({ city: { $nin: ["Bangalore"] } });
   age > 20 and < 30 - await userModel.find({ age: { $gt: 20, $lt: 30 } });
   salary between 40k–70k - await userModel.find({ salary: { $gt: 40000, $lt: 70000 } });
   orders array size > 1 - await userModel.find({ order: { $not: { $size: 1 } } });
   users with age >= 25 and salary <= 65000 await userModel.find({ age: { $lte: 25 }, salary: { $lte: 65000 }, });
   find price > 1000 in orders - await orderModel.find({ price: { $gt: 1000 } })
   find orders quantity >= 2 - await orderModel.find({ quantity: { $gt: 2 } });
   users with age not equal to 22 - await userModel.find({ age: { $ne: 22 } });

3. Logical Operators (15)
   $and → age > 25 AND city Delhi - await userModel.find({  $and: [{ age: { $gt: 25 } }, { city: "Delhi" }],});
    $or → city Delhi OR Mumbai - 
   $not → not active
   $nor → neither Delhi nor Mumbai
   active AND salary > 50k
   inactive OR salary < 50k
   city Delhi AND skills include MongoDB
   age > 25 OR salary > 60k
   NOT city Bangalore
   users who are active OR have MongoDB skill
   combine 3 conditions
   salary > 40k AND < 70k AND active
   city Delhi OR Bangalore AND active
   users with no skills OR inactive
   users not matching any condition

4. Array Queries (15)
   Find users with skill MongoDB
   Find users with multiple skills
   Find users with exactly 2 skills
   Find users with skill in ["React", "Node"]
   Find users without MongoDB skill
   Find users with empty skills
   Find users where skills include both MongoDB and Express
   Find users with at least 1 skill
   Find users with 3 skills
   Find users where skills match regex
   Find users with orders array size > 1
   Find users where orders include 101
   Find users where orders not empty
   Find users with orders size = 0
   Find users with nested array condition

🔹 5. Projection (10)
    Show only name and email
    Exclude salary field
    Show only city
    Hide \_id field
    Show name + skills
    Include only 2 fields
    Exclude multiple fields
    Project computed field
    Rename field using aggregation
    Show only first skill

🔹 6. Sorting & Limiting (10)
Sort users by age ascending
Sort by salary descending
Get top 3 highest salary users
Skip first 2 users
Limit 2 users
Sort by createdAt
Sort by name alphabetically
Combine sort + limit
Sort orders by price
Get lowest price order

🔹 7. Update Queries (10)
Update salary of a user
Update city
Add new field
Remove field
Push new skill
Pull skill
Increment salary
Update multiple users
Replace document
Update nested field

🔹 8. Delete Queries (5)
Delete one user
Delete multiple users
Delete inactive users
Delete users with no orders
Delete orders with status cancelled

🔹 9. Aggregation (20)
Count users
Group by city
Average salary
Max salary
Min age
Sum of salaries
Group by city and count
Match + group
Sort aggregation
Limit aggregation
Project aggregation
Unwind skills
Group by skills
Lookup users with orders
Total order amount
Average order price
Count orders per user
Users with more than 1 order
Highest spending user
Join users + orders
