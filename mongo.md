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
    $or → city Delhi OR Mumbai - await userModel.find({  $or: [{ city: "Delhi" }, { city: "Mumbai" }],});
   $not → not active - await userModel.find({ isActive: { $not: { $eq: true } } });
   $nor → neither Delhi nor Mumbai - await userModel.find({ $nor: [{ city: "Delhi" }, { city: "Mumbai" }],});
   active AND salary > 50k - await userModel.find({ $and: [{ isActive: true }, { salary: { $gt: 50000 } }], });
   inactive OR salary < 50k - await userModel.find({$and :[{ isActive : false} ,{salary : {$lt : 50000}}] })
   city Delhi AND skills include MongoDB - await userModel.find({{ city: "Delhi", skills: "MongoDB" }})
   age > 25 OR salary > 60k - await userModel.find({$or: [{ age: { $gt: 25 } }, { salary: { $gt: 60000 } }] })
   NOT city Bangalore - await userModel.find({{ city: { $ne: "Bangalore" } }})

   users who are active OR have MongoDB skill - await userModel.find({ $or: [{ isActive: true }, { skills: "MongoDB" }]})
   combine 3 conditions - await userModel.find( $and: [{ age: { $gt: 20 } },{ city: "Delhi" },{ isActive: true }] )
   salary > 40k AND < 70k AND active - await userModel.find({ isActive: true, salary: { $gt: 40000, $lt: 70000 }})
   city Delhi OR Bangalore AND active
   users with no skills OR inactive
   users not matching any condition

4. Array Queries (15)
   Find users with skill MongoDB - await userModel.find({ skills : "MongoDB"});
   Find users with multiple skills - { skills: { $exists: true, $ne: [] } }
   Find users with exactly 2 skills - {skills : {$size : 2}}
   Find users with skill in ["React", "Node"] - {skills : {$in : ["React", "Node.js"]}}
   Find users without MongoDB skill - {skills : {$nin : ["MongoDB"]}}
   Find users with empty skills - {skills : {$size : 0}}
   Find users where skills include both MongoDB and Express - {skills : {$all : ["MongoDB","Express"]}}
   Find users with at least 1 skill - {skills : {$exists : true  , $not : {$size : 0}}}
   Find users with 3 skills - { skills: { $size: 3 } }
   Find users where skills match regex - {skills : /mongoDB/}
   Find users with orders array size > 1 - {skills :{$not: { $size : {$gt : 1}}}}
   Find users where orders include 101 - { orders: 101 }
   Find users where orders not empty - { orders: { $ne: [] } }
   Find users with orders size = 0 - { orders: { $size: 0 } }
   Find users with nested array condition - { orders: { $exists: true } }

🔹 5. Projection (10)
Show only name and email - ({}, { name: 1, email: 1 })
Exclude salary field - ({}, { salary : 0})
Show only city - ({}, { city: 1 })
Hide \_id field - ({}, { \_id: 0 })
Show name + skills - ({}, { name: 1, skills: 1 })
Include only 2 fields - ({}, { name: 1, age: 1 })
Exclude multiple fields - ({}, { salary: 0, createdAt: 0 })
Project computed field - [{ $project: { name: 1, yearlySalary: { $multiply: ["$salary",12] } } },
]
Rename field using aggregation - [{$project : {username : "$name"}}]
Show only first skill - ({}, { skills: { $slice: 1 } })

🔹 6. Sorting & Limiting (10)
Sort users by age ascending - sort({ age: 1 })
Sort by salary descending - sort({salary : -1})
Get top 3 highest salary users - sort({salary : -1}).limit(3)
Skip first 2 users - find().skip(2)
Limit 2 users - find().limit(2)
Sort by createdAt - sort({ createdAt: 1 })
Sort by name alphabetically - sort({ name: 1 })
Combine sort + limit - sort({ salary: -1 }).limit(2)
Sort orders by price - sort({ price: 1 })
Get lowest price order - sort({ price: 1 }).limit(1)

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
Count users - await userModel.countDocuments();
Group by city - await userModel.aggregate([{$group : {_id : "$city" , count : {$sum : 1}}}])
Average salary - await userModel.aggregate([{$group : {_id : null , avgSalary : {$avg : "$salary"}}}])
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
