MongoDB (20 Questions),l,l;

1. Explain the aggregation pipeline and its stages

   > The aggregation pipeline is a powerful framework in MongoDB that allows you to process and transform data in a collection.
   > stages : A stage is a step in the aggregation pipeline that performs a specific operation on the data.

2. How does indexing work in MongoDB, and what are compound indexes?

   > Indexing in MongoDB is a way to optimize query performance by creating data structures that allow for faster retrieval of documents based on specific fields.
   > Compound indexes are indexes that include multiple fields. They can improve query performance when queries involve multiple fields that are part of the index.

3. What’s the difference between find(), findOne(), and aggregate()?

   > find() is used to retrieve multiple documents that match a specified query. It returns a cursor that can be iterated over to access the matching documents.
   > findOne() is used to retrieve a single document that matches a specified query. It returns the first matching document or null if no match is found.
   > aggregate() is used to perform complex data processing and transformation operations on the documents in a collection. It allows you to use the aggregation pipeline to perform various stages of data manipulation, such as filtering, grouping, and sorting.

4. How do you optimize MongoDB queries for performance?

   > To optimize MongoDB queries for performance, you can:
   >
   > - Use indexes to speed up query execution.
   > - Avoid using $where and JavaScript expressions in queries, as they can be slow.
   > - Use projection to return only the necessary fields in the query results.
   > - Analyze query performance using the explain() method to identify bottlenecks and optimize accordingly.

5. What is schema design and how do you model relationships in MongoDB (1:1, 1:N,N:N)?

   > Schema design in MongoDB involves structuring your data in a way that best suits your application's needs.
   > For 1:1 relationships, you can embed the related document within the main document. For example, if you have a user and a profile, you can embed the profile information within the user document.
   > For 1:N relationships, you can either embed an array of related documents within the main document or use references to link documents in different collections. For example, if you have a blog post and comments, you can embed an array of comments within the blog post document or use references to link comments to the blog post.
   > For N:N relationships, you typically use references to link documents in different collections. For example, if you have students and courses, you can create a separate collection for enrollments that contains references to both students and courses.

6. Explain data validation and how to enforce it in MongoDB

   > Data validation in MongoDB is the process of ensuring that the data being inserted or updated in a collection meets certain criteria. This can help maintain data integrity and prevent invalid data from being stored.

7. What are transactions in MongoDB and when would you use them

   > Transactions in MongoDB allow you to execute multiple operations atomically, meaning that either all operations succeed or none of them do. This is particularly useful when you need to ensure data consistency across multiple documents or collections.

8. What is a capped collection?

   > A capped collection is a fixed-size collection in MongoDB that maintains the order of documents based on their insertion time. When the collection reaches its maximum size, it automatically overwrites the oldest documents with new ones. Capped collections are useful for scenarios like logging or real-time data where you want to keep only the most recent data.

9. How does MongoDB handle concurrency?

   > Concurrency = ek hi time pe multiple users/operations database access karein
   1. locking - In this appraoch, system use Document level Locking(wiredTiger) and collection level locking (MMAPv1)
   2. Optimistic Concurrency Control - In this approach, operation start , if there is not conflict do operation, if conflict then operation fail and retry

   3. multi-version Concurrency Control (MVCC)

10. Explain change streams in MongoDB.
    > inside mongodb it is a real-time listener system. you can check all live changes inside the collection of database.


11. What’s the difference between populate() and $lookup?
> populate() is a Mongoose method that automatically replaces referenced document IDs with the actual documents by fetching data from another collection.
> $lookup is an aggregation stage in MongoDB that performs a left outer join with another collection and combines matching documents into the result.

12. How do you perform pagination in MongoDB efficiently?
> Pagination is the process of dividing a large amount of data into smaller chunks (pages) and fetching only a limited number of records at a time.

13. What is the use of the $facet stage?
> $facet is an aggregation stage in MongoDB that allows multiple aggregation pipelines to run in parallel on the same input documents and returns all the results in a single output.

14. How does MongoDB handle horizontal scaling?
> Horizontal scaling in MongoDB is achieved through sharding, which involves distributing data across multiple servers (shards) to handle large datasets and high throughput. Each shard contains a subset of the data, and a shard key is used to determine how data is distributed among the shards. This allows for increased capacity and performance as the dataset grows.

15. Difference between embedded documents vs. referenced documents.
> Embedded documents are stored directly within the parent document, allowing for faster read operations and easier data retrieval. However, they can lead to larger document sizes and may not be suitable for relationships that require frequent updates or have many related documents.
> Referenced documents, on the other hand, store only the reference (usually an ObjectId) to the related document in another collection. This approach allows for more flexibility and normalization of data.

16. How do you back up and restore a MongoDB database?
> To back up a MongoDB database, you can use the `mongodump` utility, which creates a binary export of the database. You can specify the database name and output directory for the backup. To restore a MongoDB database, you can use the `mongorestore` utility, which imports the data from the backup files into the specified database.

17. How can you enforce uniqueness on a field?
> You can enforce uniqueness on a field in MongoDB by creating a unique index on that field. This ensures that no two documents in the collection can have the same value for that field. You can create a unique index using the `createIndex()` method with the `unique` option set to `true`.

18. What are MongoDB Atlas Triggers?
> MongoDB Atlas Triggers are serverless functions that automatically execute in response to specific events in your MongoDB database, such as insert, update, or delete operations.

19. What is TTL indexing and when would you use it?
> TTL (Time-To-Live) indexing in MongoDB allows you to automatically remove documents from a collection after a specified amount of time. This is useful for scenarios like caching, logging, or storing temporary data that should not persist indefinitely.

20. How do you monitor and profile MongoDB queries?
> You can monitor and profile MongoDB queries using the `explain()` method, which provides detailed information about how a query is executed, including the query plan, index usage, and execution time. Additionally, you can use MongoDB's built-in monitoring tools like MongoDB Atlas or the `mongostat` and `mongotop` utilities to track database performance and query activity in real-time.


Express.js (20 Questions)
1.Explain middleware and the types of middleware in Express.
 > a middleware is simply a function that runs between receiving a request and sending a response.
  - Application-level middleware: app.use(req, res, next) => {} , loggging, error handling.
  - Router-level middleware: router.use(req, res, next) => {} Middleware only for a group of routes.
  - built-in middleware: app.use(express.json() ) => {} , for parsing JSON request bodies.
  - Error-handling middleware: app.use((err, req, res, next) => {})
  - third-party middleware: like cors, helmet, morgan etc.

2.How does request and response flow in Express?

  > Express receives a request, passes it through middleware, finds the matching route, performs business logic (and database operations if needed), creates a response, and sends that response back to the client.

3.What is the use of next() in Express?

   >next() is a function that tells Express, "I'm done processing this request; please continue to the next middleware or route handler."

4.How do you implement global error handling?
   
   > Catch uncaught exceptions & promise rejections – prevent crashes.
   - Log errors (with stack traces, user context, etc.) to a monitoring service.
   - Send standardized responses to the client (or show a fallback UI).
   - Avoid exposing internal details in production.

5.How do you structure a scalable Express application?

   > A scalable Express application is structured so that each part has a single   responsibility.
   - models
   - repositories
   - services
   - controllers
   - routes
   - middlewares
   - utils
   - config
   - tests 

6.How do you secure an Express API (rate limiting, headers)?
  
   > To secure an Express API, you can implement rate limiting to prevent abuse, use security headers (like Content Security Policy, X-Frame-Options), enable HTTPS, validate and sanitize input, and use authentication and authorization mechanisms (like JWT or OAuth).

7.Explain route parameter vs. query parameter.

   > Route parameters are part of the URL path and are used to capture values from specific segments of the URL. For example, in the route `/users/:id`, `:id` is a route parameter that captures the user ID from the URL.
   > Query parameters are appended to the end of the URL after a `?` and are used to pass additional data to the server. For example, in the URL `/users?id=123`, `id=123` is a query parameter that can be accessed on the server side.
8.What’s the role of CORS in Express and how to configure it?
   > CORS (Cross-Origin Resource Sharing) is a security feature implemented by browsers to restrict web applications from making requests to a different domain than the one that served the web page. In Express, you can configure CORS using the `cors` middleware, which allows you to specify which origins are allowed to access your API, as well as other options like allowed methods and headers. This helps prevent unauthorized access to your API from other domains.

9.How do you handle file uploads?
   > To handle file uploads in Express, you can use middleware like `multer`, which makes it easy to process multipart/form-data requests. You can configure `multer` to specify the destination for uploaded files, set limits on file size, and define how files should be named. Once configured, you can use it in your route handlers to access the uploaded files and perform any necessary processing or storage.

10.How would you implement logging in Express?
   > To implement logging in Express, you can use middleware like `morgan`, which provides a simple way to log HTTP requests. You can configure `morgan` to specify the format of the logs and where they should be stored (e.g., console, file, or a logging service). Additionally, you can create custom middleware to log specific events or errors in your application, and integrate with monitoring tools for more advanced logging and alerting capabilities.

11.What is the use of express-validator?

   > `express-validator` is a middleware for Express that provides a set of validation and sanitization functions to validate and sanitize user input. It helps ensure that the data being processed by your application meets certain criteria, such as being of the correct type, having a specific format, or falling within a certain range. This can help prevent security vulnerabilities like SQL injection and improve the overall robustness of your application by ensuring that only valid data is processed.

12.How do you prevent SQL/NoSQL injection in Express?

   > To prevent SQL/NoSQL injection in Express, you can:
   - Use parameterized queries or prepared statements to ensure that user input is treated as data rather than executable code.
   - Validate and sanitize all user input using libraries like `express-validator` to ensure that it meets expected formats and types.
   - Avoid constructing queries by concatenating strings with user input, as this can lead to injection vulnerabilities.
   - Implement proper error handling to avoid exposing sensitive information in error messages that could be exploited by attackers.

13.What is Helmet and how does it help with security?
   > Helmet is a collection of middleware functions for Express that helps secure your application by setting various HTTP headers. It can help protect against common web vulnerabilities such as cross-site scripting (XSS), clickjacking, and MIME-sniffing attacks. By using Helmet, you can easily configure security-related headers like Content Security Policy, X-Frame-Options, and X-XSS-Protection, which can enhance the overall security of your Express application.

14.How do you handle role-based authorization in Express?

   > To handle role-based authorization in Express, you can create middleware that checks the user's role before allowing access to certain routes or resources. This middleware can be implemented by verifying the user's authentication token (e.g., JWT) and checking the associated roles against the required roles for the route. If the user has the necessary permissions, the request can proceed; otherwise, you can return an appropriate error response (e.g., 403 Forbidden).

15.What are virtual routes and when are they useful?
   > Virtual routes in Express are routes that do not correspond to actual endpoints but are used to group related routes together. They can be useful for organizing your application's routing structure and applying middleware to a group of routes without having to repeat the middleware for each individual route. For example, you could create a virtual route for all user-related routes (e.g., `/users`) and apply authentication middleware to that virtual route, ensuring that all user-related routes require authentication without having to specify it for each route separately.

16.Difference between synchronous and asynchronous middleware.
   > Synchronous middleware executes in a blocking manner, meaning that the next middleware or route handler will not be called until the current middleware has completed its execution. Asynchronous middleware, on the other hand, allows for non-blocking execution, meaning that the next middleware or route handler can be called while the current middleware is still processing. This is typically achieved using callbacks, promises, or async/await syntax in JavaScript. Asynchronous middleware is often used for tasks that involve I/O operations, such as database queries or API calls, to prevent blocking the event loop and improve performance.

17.How do you optimize performance in Express apps?
   > To optimize performance in Express apps, you can:
   - Use middleware efficiently by only applying it to routes that need it.
   - Implement caching strategies to reduce the load on your server and improve response times.
   - Use a reverse proxy like Nginx to handle static assets and load balancing.
   - Optimize database queries and use connection pooling to improve database performance.
   - Minimize the use of synchronous code and leverage asynchronous programming to prevent blocking the event loop.
   - Use compression middleware to reduce the size of responses sent to clients.
   - Monitor and profile your application to identify and address performance bottlenecks.
18.What is a proxy in Express and how to set it?

   > A proxy in Express is a server that acts as an intermediary for requests from clients seeking resources from other servers. It can be used to forward requests to another server, handle load balancing, or provide additional security. To set up a proxy in Express, you can use the `http-proxy-middleware` package, which allows you to easily create a proxy middleware that forwards requests to a specified target server. You can configure the proxy middleware with options such as the target URL, path rewrites, and additional headers as needed.

19.What is the use of app.locals and res.locals?

   > `app.locals` is an object that is available throughout the lifetime of the application and can be used to store variables or functions that you want to be accessible in all parts of your Express app. It is typically used for application-level data or configuration.
   > `res.locals` is an object that is specific to each request and response cycle. It is used to store data that you want to pass from middleware to the next middleware or route handler during the processing of a request. This can be useful for passing user information, error messages, or any other data that needs to be available for the duration of the request.

20.How can you implement request tracing in Express?
   > To implement request tracing in Express, you can use middleware to generate a unique identifier (e.g., a UUID) for each incoming request and attach it to the request object. This identifier can then be included in log messages and sent to monitoring tools to track the flow of requests through your application. You can also use libraries like `cls-hooked` or `async_hooks` to maintain context across asynchronous operations, allowing you to trace requests even when they involve multiple asynchronous calls. Additionally, integrating with distributed tracing systems like OpenTelemetry can provide more comprehensive tracing across microservices and external dependencies.

React.js (30 Questions)

1.Explain the React reconciliation algorithm.
2.What are controlled vs. uncontrolled components?
3.How does React handle context and why use it?
4.What are the common performance optimization techniques in React?
5.How does memoization work in React (React.memo, useMemo)?
6.How does React handle batching of state updates?
7.What are custom hooks and when would you use them?
8.Explain lazy loading and code splitting in React.
9.What’s the difference between useEffect and useLayoutEffect?
10.How does React’s concurrent mode work?
11.What is the virtual DOM and how does React use it?
12.How do you implement SSR (Server-Side Rendering) with React?
13.Difference between lifting state and prop drilling.
14.What is suspense in React?
15.How do you manage state in large applications (Redux, Context, Zustand)?
16.How does hydration work in React with SSR?
17.How do you secure a React frontend?
18.Explain error boundaries in React.
19.How does React Router handle dynamic routes?
20.How do you handle access control (auth-guard) in React?
21.How do you use useReducer and what is it best for?
22.How do you handle WebSocket or real-time data in React?
23.What is the role of key in React lists?
24.Explain compound components pattern.
25.How does React DevTools work under the hood?
26.What is the StrictMode in React and why use it?
27.How would you implement theme switching in React?
28.How do you test React components (Jest, RTL)?
29.How do you implement HOC (Higher-Order Components)?
30.What is the role of forwardRef in React?

Node.js (20 Questions)
1.What is the event loop in Node.js and how does it work?
2.Explain the difference between process.nextTick() and setImmediate().
3.How does Node.js handle asynchronous I/O?
4.What are streams and how do you use them?
5.How does clustering work in Node.js?
6.Explain how you’d implement a caching layer in Node.
7.How do you handle large file uploads efficiently?
8.What are child processes and how are they used?
9.What is the role of buffers in Node.js?
10.How do you monitor and debug Node.js performance?
11.What are worker threads and when would you use them?
12.Explain how you’d secure a Node.js application.
13.How do you manage environment variables securely?
14.What’s the difference between CommonJS and ES modules?
15.How do you handle rate limiting in Node.js?
16.How do you implement JWT authentication in Node.js?
17.How does dependency injection work in Node?
18.What is the role of fs/promises in Node?
19.How can you prevent memory leaks?
20.How would you implement logging and metrics?

System Design / DevOps (10 Questions)

1.How would you design a scalable MERN-based e-commerce platform?
2.How do you deploy a MERN app on cloud platforms (e.g., Vercel, Heroku, AWS)?
3.What is CI/CD and how would you implement it for a MERN app?
4.How do you manage environment configurations for different environments?
5.What’s your approach to logging and monitoring in production?
6.How would you implement role-based access control (RBAC)?
7.How do you ensure your REST APIs are RESTful?
8.What is the difference between monolithic and microservice architectures?
9.How would you handle versioning in your APIs?
10.How do you handle scaling a database with growing user base
