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
   - middlewares
   - routes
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

  > Reconciliation is the process React uses to compare the new Virtual DOM with the previous Virtual DOM and determine the minimum changes needed to update the actual browser DOM efficiently.

2.What are controlled vs. uncontrolled components?
  > A controlled component is a form element whose value is controlled by React state. React becomes the single source of truth for the input data.
  > An uncontrolled component is a form element that manages its own state internally, and React accesses its value using a ref when needed.

3.How does React handle context and why use it?
  >Context is a React feature that allows data to be shared across multiple components without passing props manually through every level of the component tree (prop drilling).

4.What are the common performance optimization techniques in React?
  - React.memo() prevents a functional component from re-rendering if its props have not changed.
  - useMemo() memoizes the result of a calculation and recomputes it only when its dependencies change
  - useCallback() memoizes a function so that the same function reference is reused between renders.
  - Code splitting loads only the JavaScript required for the current page, reducing the initial bundle size.

5.How does memoization work in React (React.memo, useMemo)?
   > Memoization is an optimization technique that stores (caches) previously computed values or component outputs so they can be reused instead of being recalculated or re-rendered unnecessarily.
   > React.memo() is a Higher-Order Component (HOC) that prevents a functional component from re-rendering if its props have not changed.
   > useMemo() caches the result of an expensive calculation and recomputes it only when its dependencies change.

6.How does React handle batching of state updates?

  > Batching is the process by which React groups multiple state updates together and performs a single re-render instead of re-rendering after each update.
  > React collects several setState() calls and updates the UI once, making the application faster and more efficient.

7.What are custom hooks and when would you use them?

  > A custom hook is a JavaScript function whose name starts with use and that allows you to extract and reuse stateful logic across multiple components.
  > Custom hooks let you write logic once and reuse it anywhere, avoiding code duplication.

8.Explain lazy loading and code splitting in React.
  > Lazy loading is a technique that delays loading a component until it is actually needed.
  > Code splitting is a technique that breaks a large JavaScript bundle into smaller chunks so that only the required code is loaded when needed. This can be achieved in React using dynamic import() and React.lazy().

9.What’s the difference between useEffect and useLayoutEffect?

   > useEffect runs after React updates the DOM and after the browser has painted the screen.
   > useLayoutEffect runs synchronously after React updates the DOM but before the browser paints the screen.
10.How does React’s concurrent mode work?

   > Concurrent Rendering is a React feature that allows React to prepare multiple versions of the UI and prioritize updates, making applications more responsive and preventing the UI from freezing during expensive renders.

11.What is the virtual DOM and how does React use it?

   > The Virtual DOM (VDOM) is a lightweight JavaScript representation of the real DOM. React uses it to efficiently determine what has changed in the UI and update only those parts in the actual DOM.

12.How do you implement SSR (Server-Side Rendering) with React?

  > Server-Side Rendering (SSR) is the process of rendering React components on the server and sending the fully generated HTML to the browser before the JavaScript bundle loads.

13.Difference between lifting state and prop drilling.

  > Lifting state is the process of moving state from child components to their nearest common parent so that multiple components can share and synchronize the same data.

  > Prop drilling is the process of passing props through multiple intermediate components to reach a deeply nested component.

14.What is suspense in React?

  > Suspense is a React component that lets you display a fallback UI while waiting for asynchronous operations, such as lazy-loaded components or data, to finish loading

15.How do you manage state in large applications (Redux, Context, Zustand)?

  > Context API is a built-in React feature that allows data to be shared across components without prop drilling.
  > Context API is a built-in React feature that allows data to be shared across components without prop drilling.
  > Zustand is a lightweight state management library that uses hooks to create and manage global state with minimal boilerplate.

16.How does hydration work in React with SSR?

  > Hydration is the process by which React attaches event handlers and restores interactivity to the HTML that was pre-rendered on the server.
  > SSR sends ready-made HTML to the browser, and hydration "wakes it up" so it behaves like a normal React application.

17.How do you secure a React frontend?

  > Securing a React frontend means protecting the application and its users from common vulnerabilities such as XSS, CSRF, token theft, insecure API calls, and exposing sensitive information.

   > Important: Frontend security improves protection, but real security must always be enforced on the backend because frontend code is visible to users

18.Explain error boundaries in React.

   > Error Boundaries are React components that catch JavaScript errors occurring in their child component tree during rendering, lifecycle methods, and constructors, and display a fallback UI instead of crashing the entire application.

19.How does React Router handle dynamic routes?

   > Dynamic routes are routes that contain variable segments (parameters) whose values are determined at runtime. React Router uses route parameters to render different content using the same component.
   > For example, a route defined as `/users/:id` can match URLs like `/users/123` or `/users/abc`, where `:id` is a dynamic segment that can be accessed within the component to fetch and display the appropriate user data based on the value of `id`.

20.How do you handle access control (auth-guard) in React?

   > An Auth Guard (Protected Route) is a mechanism that restricts access to certain pages or components based on a user's authentication or authorization status.

21.How do you use useReducer and what is it best for?
   > useReducer is a React Hook used to manage complex state logic by updating state through actions and a reducer function.
   > It is best for scenarios where state transitions are complex or when the next state depends on the previous state, such as in form handling, managing multiple related state variables, or implementing a Redux-like state management pattern within a component.

22.How do you handle WebSocket or real-time data in React?

   > To handle WebSocket or real-time data in React, you can use the `useEffect` hook to establish a WebSocket connection when the component mounts and clean it up when the component unmounts. You can listen for messages from the WebSocket server and update the component's state accordingly to reflect real-time changes in the UI. Additionally, you can use libraries like `socket.io-client` for easier integration with WebSocket servers that support Socket.IO.

23.What is the role of key in React lists?
   > The `key` prop in React lists is a unique identifier that helps React identify which items have changed, been added, or removed. It allows React to optimize the rendering process by efficiently updating only the necessary components when the list changes. Using a stable and unique key (such as an ID) is important to ensure that React can correctly manage the list items and maintain their state across renders.

24.Explain compound components pattern.
   > The compound components pattern is a design pattern in React that allows you to create a set of related components that work together to manage state and behavior. It typically involves a parent component that holds the state and logic, and child components that consume the state and provide specific functionality. This pattern promotes better separation of concerns and makes it easier to manage complex interactions between components while keeping the API simple and intuitive for developers using the components.

25.How does React DevTools work under the hood?
   > React DevTools is a browser extension that allows developers to inspect the React component tree, view props and state, and analyze performance. Under the hood, it uses the React Developer Tools API to access the internal data structures of React components and render them in a user-friendly interface. It hooks into the React reconciliation process to track component updates and provides insights into how components are rendered and updated in real-time.

26.What is the StrictMode in React and why use it?
   > StrictMode is a tool for highlighting potential problems in an application. It activates additional checks and warnings for its descendants, such as identifying unsafe lifecycle methods, detecting unexpected side effects, and ensuring that components are resilient to future changes in React. StrictMode does not render any visible UI and does not affect the production build, but it helps developers write safer and more robust code during development.

27.How would you implement theme switching in React?
   > To implement theme switching in React, you can use the Context API to create a ThemeContext that holds the current theme state and a function to toggle between themes. You can then wrap your application in a ThemeProvider component that provides the theme context to all child components. Inside your components, you can consume the theme context to apply the appropriate styles based on the current theme and provide a UI element (like a button) to allow users to switch themes.

28.How do you test React components (Jest, RTL)?
   > To test React components, you can use Jest as the testing framework and React Testing Library (RTL) for rendering components and simulating user interactions. Jest provides a powerful and flexible testing environment, while RTL focuses on testing components from the user's perspective by encouraging best practices for writing tests that are maintainable and resilient to changes in the component's implementation. You can write tests to check if components render correctly, handle user interactions, and manage state as expected.

29.How do you implement HOC (Higher-Order Components)?
   > A Higher-Order Component (HOC) is a function that takes a component and returns a new component with enhanced functionality. To implement an HOC, you can create a function that accepts a component as an argument, wraps it in another component, and adds additional props, state, or behavior as needed. The HOC can then be used to enhance multiple components with the same functionality without repeating code. For example, you could create an HOC that adds authentication logic to a component, allowing you to easily protect multiple routes in your application.

30.What is the role of forwardRef in React?
   > `forwardRef` is a React function that allows you to pass a ref through a component to one of its child components. This is useful when you want to access the DOM node or a child component's instance from a parent component. By using `forwardRef`, you can create reusable components that can be easily integrated with other components that require direct access to their underlying DOM elements or instances, while still maintaining the encapsulation and reusability of the component.

Node.js (20 Questions)
1.What is the event loop in Node.js and how does it work?
2.Explain the difference between process.nextTick() and setImmediate().

   > process.nextTick() is a Node.js method that schedules a callback function to be executed immediately after the current operation completes, before the event loop continues to the next phase.

   > setImmediate() is a Node.js method that schedules a callback function to be executed in the next iteration of the event loop, during the check phase.

3.How does Node.js handle asynchronous I/O?
4.What are streams and how do you use them?

   
  > Streams are objects in Node.js that allow you to read or write data piece by piece (chunks) instead of loading the entire data into memory at once.

5.How does clustering work in Node.js?

   > Clustering is a technique in Node.js that allows you to create multiple worker processes to utilize all CPU cores and handle more requests simultaneously.

6.Explain how you’d implement a caching layer in Node.

   > Client Request
           ↓
    Check Cache (Redis)
           ↓
   Cache Hit? ── Yes ──> Return Cached Data
           │
           No
           ↓
   Fetch From Database
           ↓
   Store Result In Cache
           ↓
   Return Response

7.How do you handle large file uploads efficiently?

   > Receive the file as a stream.
   > Process it chunk by chunk.
   > Save it to disk or upload directly to S3.
   > Validate file size and type.
   > Handle errors and clean up partial uploads

8.What are child processes and how are they used?

   > A child process is a separate process created by a Node.js application to execute tasks independently from the main process.

9.What is the role of buffers in Node.js?

   > Buffers are objects in Node.js used to store and manipulate binary data directly in memory.

10.How do you monitor and debug Node.js performance?

   > I monitor Node.js performance by tracking CPU usage, memory consumption, event loop delays, response times, and errors. I use built-in tools like process, console.time() and the Node.js inspector, along with profiling and monitoring tools such as Chrome DevTools, Clinic.js, PM2, and APM solutions like New Relic or Datadog to identify bottlenecks and optimize performance.

11.What are worker threads and when would you use them?
12.Explain how you’d secure a Node.js application.
13.How do you manage environment variables securely?
14.What’s the difference between CommonJS and ES modules?

   > CommonJS 
   > use require for importing modules
   > use module.exports for exporting modules
   > Loading is synchronous
   > File extension is .js (default)
   > browser support is limited (requires bundlers like Webpack or Browserify)

   > ES Modules
   > use import for importing modules
   > use export for exporting modules
   > Loading is asynchronous
   > File extension is .mjs (default)
   > browser support is native (modern browsers)
   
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
