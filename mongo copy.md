# 10gen to MONGODB => 2007

# it first version came into 2009

# Designed for flexibility, scalability, and performance, MongoDB is a document-oriented database

# JSON and BSON

## Insert a document into a collection

1. await User.create({ name: "John", email: "john@gmail.com" });
   ✔ Inserts directly
   ✔ Runs validation
   ✔ Can insert single OR multiple documents

2. await User.create([{ name: "A" }, { name: "B" } ]);
   👉 Use this in 90% of cases

3. const user = new User({ name: "Adarsh" });
   await user.save();
   ✔ Gives you control before saving
   ✔ You can modify data before insert
   ✔ Runs middleware (pre, post hooks)

4. await User.insertMany([ { name: "A" }, { name: "B" } ]);
   ✔ Fastest way to insert multiple documents
   ✔ Does NOT run validation
   ✔ Does NOT run middleware (pre, post hooks)
   ✔ Better performance than looping .save()

   # seeding database

   # large data imports

5. await User.collection.insertOne({ name: "Adarsh" });
   ✔ Bypasses Mongoose, directly uses MongoDB driver
   ✔ Does NOT run validation
   ✔ Does NOT run middleware (pre, post hooks)
   ✔ Use for single document insertions when you want maximum performance and don't need Mongoose features
   awat user.in

   # you want maximum performance

   # you intentionally skip Mongoose features

6. await User.collection.insertMany([{ name: "A" }, { name: "B" } ]);
   ✔ Bypasses Mongoose, directly uses MongoDB driver
   ✔ Does NOT run validation
   ✔ Does NOT run middleware (pre, post hooks)
   ✔ Use for bulk insertions when you want maximum performance and don't need Mongoose features

   # bulk insertions

   # you intentionally skip Mongoose features

\*\*\*\* 👉 Middleware = functions that run automatically before or after certain operations

7.  Pre Middleware (pre)

    userSchema.pre("save", function (next) {
    console.log("Before saving...");
    next();
    });

8.  Post Middleware (post)
    userSchema.post("save", function (doc, next) {
    console.log("After saving:", doc);
    next();
    });

# document middleware vs query middleware

9. Ordered Insert (Default Behavior)
   await User.insertMany(data); // ordered: true by default

   🔴 Behavior: # Inserts documents one by one (in order) # ❌ If ONE document fails → entire process stops # Remaining documents are NOT inserted

10. Unordered Insert
    await User.insertMany(data, { ordered: false });

    🟢 Behavior: # Attempts to insert ALL documents (in any order) # If ONE document fails → process continues # Remaining documents are still inserted

11. Case-Insensitive Search
    await User.find({
    name: { $regex: "^adarsh$", $options: "i" }
    });

    # ✔ "i" → makes it case-insensitive

    # ✔ Matches: Adarsh, adarsh, ADARSH ❌ Slower (can’t use index properly) ❌ Bad for large datasets

12. Comparison Operators
    # $eq → Equal = await User.find({ age: { $eq: 20 } }); → =
    # $ne → Not Equal = await User.find({ age: { $ne: 20 } }); → ≠
    # $gt → Greater Than = await User.find({ age: { $gt: 20 } }); → >
    # $gte → Greater Than or Equal = await User.find({ age: { $gte: 20 } }); → ≥
    # $lt → Less Than = await User.find({ age: { $lt: 20 } }); → <
    # $lte → Less Than or Equal = await User.find({ age: { $lte: 20 } }); → ≤
    # $in → In = await User.find({ age: { $in: [20, 30, 40] } }); → IN
    # $nin → Not In = await User.find({ age: { $nin: [20, 30, 40] } }); → NOT IN

13 . Logical Operators # $and → AND = await User.find({ $and: [{ age: { $gt: 20 } }, { city: "Delhi" }] }); → AND # $or → OR = await User.find({ $or: [{ age: { $gt: 20 } }, { city: "Delhi" }] }); → OR # $nor → NOR = await User.find({ $nor: [{ age: { $gt: 20 } }, { city: "Delhi" }] }); → NOR # $not → NOT = await User.find({ age: { $not: { $gt: 20 } } }); → NOT

14. Array Operators

    # $all → All = await User.find({ hobbies: { $all: ["reading", "gaming"] } }); → ALL

    # $elemMatch → Element Match = await User.find({ scores: { $elemMatch: { $gt: 80, $lt: 90 } } }); → Matches array elements that satisfy multiple conditions

    # $size → Size = await User.find({ hobbies: { $size: 3 } }); → Matches arrays with specific number of elements

15. Cursors and Pagination

    # skip → Skips a specified number of documents = await User.find().skip(10); → Skips first 10 documents

    # limit → Limits the number of documents returned = await User.find().limit(5); → Returns only 5 documents

    # sort → Sorts the results = await User.find().sort({ age: -1 }).exec(); → Sorts by age in descending order

    # count → Counts the number of documents that match the query = await User.find({$gt : 250}).count()

    // • skip() can be inefficient for
    large offsets.
    • Using sort() on large result
    sets may impact performance.

16. type of find method

    # findOne → Returns the first document that matches the query = await User.findOne({ name: "Adarsh" }); → Returns single document

    # findById → Finds a document by its \_id field = await User.findById("64b8c9f1e4b0a5d6c8f9a2b"); → Returns single document by ID

    # find → Returns an array of documents that match the query = await User.find({ age: { $gt: 20 } }); → Returns array of documents

17. Complex Expressions

    # $expr → Allows use of aggregation expressions in queries = await User.find({ $expr: { $gt: ["$age", 30] } }); → Compares field value to a specified value

    # $where → Executes JavaScript code for more complex queries = await User.find({ $where: "this.age > 30 && this.city === 'Delhi'" }); → Executes JavaScript code (use with caution)

    # $cond → Conditional operator = await User.find({ $expr: { $cond: { if: { $gte: ["$age", 18] }, then: "Adult", else: "Minor" } } }); → Returns "Adult" if age ≥ 18, otherwise "Minor"

18. await User.find({
    $expr: { $gt: ["$salary", "$expenses"] }
    });
19. await User.find({
    $expr: {
       $gt: [
         { $subtract: ["$salary", "$expenses"] },
    20000
    ]
    }
 });
20. await User.aggregate([
    {
    $project: {
                  name: 1,
                  status: {
                  $cond: {
                     if: { $gte: ["$age", 18] },
    then: "Adult",
    else: "Minor"
    }
    }
    }
    ]);
21. Element Operators

    # $exists → Checks if a field exists = await User.find({ email: { $exists: true } }); → Finds documents where email field exists

    # $type → Checks the BSON type of a field = await User.find({ age: { $type: "number" } }); → Finds documents where age is a number

    # $regex → Regular Expression = await User.find({ name: { $regex: "^A", $options: "i" } }); → Finds documents where name starts with "A" (case-insensitive)

    # $size → Size = await User.find({ hobbies: { $size: 3 } }); → Finds documents where hobbies array has exactly 3 elements

22. $all vs $elemMatch

    # $all → Matches if all specified values are present in the array = await User.find({ hobbies: { $all: ["reading", "gaming"] } }); → Matches if both "reading" and "gaming" are in hobbies array (order doesn't matter)

    # $elemMatch → Matches if at least one array element satisfies multiple conditions = await User.find({ scores: { $elemMatch: { $gt: 80, $lt: 90 } } }); → Matches if at least one score is greater than 80 and less than 90

23. All update ways

    # findOneAndUpdate → Finds a document and updates it atomically = await User.findOneAndUpdate({ name: "Adarsh" }, { age: 30 }, { new: true }); → Returns the updated document

    # updateOne → Updates the first document that matches the filter = await User.updateOne({ name: "Adarsh" }, { age: 30 }); → Returns update result (not the document)

    # updateMany → Updates all documents that match the filter = await User.updateMany({ city: "Delhi" }, { city: "New Delhi" }); → Returns update result (not documents)

    # findByIdAndUpdate → Finds a document by ID and updates it = await User.findByIdAndUpdate("64b8c9f1e4b0a5d6c8f9a2b", { age: 30 }, { new: true }); → Returns the updated document by ID

24. All delete ways

    # findOneAndDelete → Finds a document and deletes it atomically = await User.findOneAndDelete({ name: "Adarsh" }); → Returns the deleted document

    # deleteOne → Deletes the first document that matches the filter = await User.deleteOne({ name: "Adarsh" }); → Returns delete result (not the document)

    # deleteMany → Deletes all documents that match the filter = await User.deleteMany({ city: "Delhi" }); → Returns delete result (not documents)

    # findByIdAndDelete → Finds a document by ID and deletes it = await User

    # findByIdAndDelete("64b8c9f1e4b0a5d6c8f9a2b"); → Returns the deleted document by ID

25. indexes

    # Single Field Index = await User.createIndex({ email: 1 }); → Creates an index on the email field (1 for ascending, -1 for descending)

    # Compound Index = await User.createIndex({ name: 1, age: -1 }); → Creates an index on name (ascending) and age (descending)

    # Unique Index = await User.createIndex({ email: 1 }, { unique: true }); → Ensures that all values in the email field are unique

    # Text Index = await User.createIndex({ description: "text" }); → Enables text search on the description field

    # Geospatial Index = await User.createIndex({ location: "2dsphere" }); → Enables geospatial queries on the location field

26. managing indexes

    # List Indexes = await User.listIndexes(); → Lists all indexes on the User collection

    # await User.collection.getIndexes(); → Lists all indexes on the User collection (including default \_id index)

    # await user.collection.createIndex({ email: 1 }, { unique: true }); → Creates a unique index on the email field

    # Drop Index = await User.collection.dropIndex("email_1"); → Drops the index named "email_1"

    # Drop All Indexes = await User.collection.dropIndexes(); → Drops all indexes on the User collection (except the default \_id index)

27. aggregation framework

    # $match → Filters documents = await User.aggregate([{ $match: { age: { $gt: 30 } } }]); → Matches documents where age is greater than 30

    # $group → Groups documents by a specified key = await User.aggregate([{ $group: { _id: "$city", totalUsers: { $sum: 1 } } }]); → Groups users by city and counts total users in each city

    # $search → Performs text search = await User.aggregate([{ $search: { text: { query: "John", path: "name" } } }]); → Searches for documents where name contains "John"

    # $sort → Sorts the results = await User.aggregate([{ $sort: { age: -1 } }]); → Sorts documents by age in descending order

    # $project → Reshapes the documents = await User.aggregate([{ $project: { name: 1, age: 1, _id: 0 } }]); → Returns only name and age fields, excluding \_id

    # $limit → Limits the number of documents = await User.aggregate([{ $limit: 5 }]); → Returns only the first 5 documents

    # $skip → Skips a specified number of documents = await User.aggregate([{ $skip: 10 }]); → Skips the first 10 documents

    # $lookup → Performs a left outer join with another collection = await User.aggregate([{ $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } }]); → Joins User collection with Orders collection based on user ID

    # $unwind → Deconstructs an array field into multiple documents = await User.aggregate([{ $unwind: "$hobbies" }]); → Creates a separate document for each hobby in the hobbies array

    # $facet → Allows multiple aggregation pipelines in a single stage = await User.aggregate([{ $facet: { ageGroups: [{ $bucket: { groupBy: "$age", boundaries: [0, 18, 30, 50, 100], default: "Other" } }], cityCounts: [{ $group: { _id: "$city", count: { $sum: 1 } } }] } }]); → Creates two facets: one for age groups and one for city counts

    # $bucket → Categorizes documents into groups based on specified boundaries = await User.aggregate([{ $bucket: { groupBy: "$age", boundaries: [0, 18, 30, 50, 100], default: "Other" } }]); → Buckets users into age groups
    
    # $addFields → Adds new fields to documents = await User.aggregate([{ $addFields: { fullName: { $concat: ["$firstName", " ", "$lastName"] } } }]); → Adds a fullName field by concatenating firstName and lastName

// debounce and throttle
// lodash library

# in aggeration we have two thing : 1 stage and operators


{} + []
{} - []
[] + {}
true + true
true + false
false + false
"5" + 5
"5" - 5

// 68, 69,70,88,90,66,,91,