1. Explain the aggregation pipeline and its stages
  # The aggregation pipeline is a powerful framework in MongoDB that allows you to process and transform data in a collection.

  # stages : A stage is a step in the aggregation pipeline that performs a specific operation on the data.

2. How does indexing work in MongoDB, and what are compound indexes?
    # Indexing in MongoDB is a way to optimize query performance by creating data structures that allow for faster retrieval of documents based on specific fields.
    
    # Compound indexes are indexes that include multiple fields. They can improve query performance when queries involve multiple fields that are part of the index.

3. What’s the difference between find(), findOne(), and aggregate()?
    # find() is used to retrieve multiple documents that match a specified query. It returns a cursor that can be iterated over to access the matching documents.

    # findOne() is used to retrieve a single document that matches a specified query. It returns the first matching document or null if no match is found.

    # aggregate() is used to perform complex data processing and transformation operations on the documents in a collection. It allows you to use the aggregation pipeline to perform various stages of data manipulation, such as filtering, grouping, and sorting.

4. How do you optimize MongoDB queries for performance?
    # To optimize MongoDB queries for performance, you can:
    # - Use indexes to speed up query execution.
    # - Avoid using $where and JavaScript expressions in queries, as they can be slow.
    # - Use projection to return only the necessary fields in the query results.
    # - Analyze query performance using the explain() method to identify bottlenecks and optimize accordingly.

5. What is schema design and how do you model relationships in MongoDB (1:1, 1:N,N:N)? 

    # Schema design in MongoDB involves structuring your data in a way that best suits your application's needs. 

    # For 1:1 relationships, you can embed the related document within the main document. For example, if you have a user and a profile, you can embed the profile information within the user document.

    # For 1:N relationships, you can either embed an array of related documents within the main document or use references to link documents in different collections. For example, if you have a blog post and comments, you can embed an array of comments within the blog post document or use references to link comments to the blog post.

    # For N:N relationships, you typically use references to link documents in different collections. For example, if you have students and courses, you can create a separate collection for enrollments that contains references to both students and courses.

6. Explain data validation and how to enforce it in MongoDB
    # Data validation in MongoDB is the process of ensuring that the data being inserted or updated in a collection meets certain criteria. This can help maintain data integrity and prevent invalid data from being stored.

7. What are transactions in MongoDB and when would you use them
    # Transactions in MongoDB allow you to execute multiple operations atomically, meaning that either all operations succeed or none of them do. This is particularly useful when you need to ensure data consistency across multiple documents or collections.

8. What is a capped collection?
    # A capped collection is a fixed-size collection in MongoDB that maintains the order of documents based on their insertion time. When the collection reaches its maximum size, it automatically overwrites the oldest documents with new ones. Capped collections are useful for scenarios like logging or real-time data where you want to keep only the most recent data.

9. How does MongoDB handle concurrency?
    # Concurrency = ek hi time pe multiple users/operations database access karein

    1. locking  - In this appraoch, system use Document level Locking(wiredTiger) and collection level locking (MMAPv1)
    2. Optimistic Concurrency Control - In this approach, operation start , if there is not conflict do operation, if conflict then operation fail and retry

    3. multi-version Concurrency Control (MVCC) 

10. Explain change streams in MongoDB.
   # inside mongodb it is a real-time listener system. you can check all live changes inside the collection of database.
   

