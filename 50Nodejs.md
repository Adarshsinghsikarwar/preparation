1. what is node.js built on top of ?
   Node.js is built on top of the V8 JavaScript engine and uses libuv for asynchronous, non-blocking operations.

2. In node.js file , what does this refer to at the top level ?
   In Node.js, top-level this refers to module.exports, not the global object. This happens because Node.js wraps every file inside a module wrapper function internally. Due to this wrapper, the file gets its own module scope, and this points to the exports object of that module.

3. which of the following is not availabe in node.js repl ? a. console b. process c. global d. **dirname
   **dirname is not available in the Node.js REPL because it is not a global variable. It is provided only inside Node.js module files through the internal module wrapper function. The REPL environment does not use this wrapper, so \_\_dirname is undefined there.

4. what wrapper does node.js apply to every module 's code before executing .
   Node.js applies a module wrapper function around every module before execution.

5. where are built modules like fs and http stored in node.js
   The fs module is mainly defined in lib/fs.js, but its actual file-system operations are implemented using C/C++ bindings and libuv inside Node.js core.

The http module is mainly implemented in lib/http.js and related internal JavaScript files, while low-level networking operations are handled by Node.js core networking code written in C/C++.

6. when node can't find a module name in built-in list . where does it look next.

When Node.js cannot find a module in the built-in modules list, it next looks for local files or directories if a path is provided. If no path is given, Node searches for the module inside node_modules directories, starting from the current folder and then moving upward through parent directories until the module is found or a MODULE_NOT_FOUND error occurs.

7. what is the key difference between in how built-in vs external modules are loaded by v8.

Built-in modules are loaded directly from the Node.js runtime/core, while external modules are loaded from the file system (node_modules) at runtime.

8.  what does exports inside a module refer to ?

shortcut for module.exports. It is an object that is used to export values from a module so that they can be imported and used in other modules.

9. what optimization does node.js use to aviod recompiling built-in modules on every run ?

Node.js avoids recompiling built-in modules on every run by caching and bundling core modules inside the Node.js binary using V8 startup snapshots and internal module caching.

10. which path prefix tells node.js that a module is local (your own file) ?

The path prefixes ./ and ../ tell Node.js that a module is local. ./ refers to the current directory, while ../ refers to the parent directory. These prefixes instruct Node.js to load the module from the local file system instead of searching built-in modules or node_modules.

11. what is the difference between fs.readfile() and fs.readfileSync() ?

fs.readFile() reads a file asynchronously (non-blocking), while fs.readFileSync() reads a file synchronously (blocking).

12. what does fs.existsSync() return ?

fs.existsSync() returns a boolean value. It returns true if the specified file or directory exists, and false if it does not exist. It is a synchronous and blocking method in Node.js.

13. In the execution of fs.readfile() , what runs immediately after the call ?

In the execution of fs.readFile(), the next line of code runs immediately after the call because fs.readFile() is asynchronous and non-blocking. Node.js sends the file-reading task to libuv and continues executing the remaining code without waiting for the file operation to complete.

14. which fs method is best for monitoring a directory for file changes.

The best fs method for monitoring a directory for file changes is fs.watch(). It asynchronously watches files or folders and triggers a callback whenever changes such as modifications, renaming, creation, or deletion occur. It is efficient because it uses the operating system’s file watching mechanism.

15. why is the path.join() prefered over manual string concatenation for file path ?

path.join() is preferred over manual string concatenation because it automatically uses the correct path separator for the operating system, removes duplicate slashes, normalizes paths, and creates cross-platform compatible file paths. This makes the code safer, cleaner, and more reliable.

16. what does path.basename('/modules/user.js , '.js') return ?

path.basename('/modules/user.js', '.js') returns 'user'. It extracts the base name of the file from the given path and removes the specified extension '.js' from it.

17. what is the difference between path.join() and path.resolve() ?

path.join() concatenates path segments and normalizes the resulting path, but it does not resolve it to an absolute path. It simply joins the segments together.

path.resolve() resolves a sequence of paths into an absolute path. It processes the paths from right to left, starting with the last one, and resolves them against the current working directory or a specified base path. It also normalizes the resulting path.

18. what does os.platform() return in node.js ?

os.platform() returns a string identifying the operating system platform on which the Node.js process is running. Possible values include 'win32' for Windows, 'darwin' for macOS, and 'linux' for Linux.

19. what unit does os.totalmem() return memory in ?

os.totalmem() returns the total amount of system memory in bytes.

20. what class form the events modules in the foundation of nodes.js event-driven architecture ?

The EventEmitter class from the events module forms the foundation of Node.js's event-driven architecture. It allows objects to emit named events and register listeners for those events, enabling asynchronous communication between different parts of an application.

21. is emitter.emit synchronous or asynchronous ?

emitter.emit() is synchronous. When you call emitter.emit(), it synchronously calls all the listeners registered for that event in the order they were registered. The emit method does not wait for any asynchronous operations within the listeners to complete before returning.

22. what is the difference between emitter.on() and emitter.once() ?

emitter.on() registers a listener that will be called every time the specified event is emitted, while emitter.once() registers a listener that will be called only the next time the specified event is emitted, and then it will be automatically removed.

23. Given this code --what is the output order?
    emitter.on('event', () => console.log('on event'));
    console.log('before emit');
    emitter.emit('event');
    console.log('after emit');

The output order will be:
before emit
on event  
 after emit

25. when is the request handler callback in http.createServer(callback) executed ?

The request handler callback in http.createServer() is executed every time an HTTP request is received by the server. When a client makes a request to the server, the callback function is called with the request and response objects as arguments, allowing you to handle the incoming request and send back a response.

26. In a raw HTTP server, why must you collect request body data in chunks using req.on("data") ?

    In a raw HTTP server, you must collect request body data in chunks using req.on("data") because the request body can be large and may not arrive all at once. The data is streamed in chunks, and using req.on("data") allows you to handle each chunk as it arrives without blocking the event loop. This approach is efficient and prevents memory issues that could arise from trying to read the entire request body at once.

27. what event fires on a request stream when all chuncks have been received ?

The 'end' event fires on a request stream when all chunks have been received. This event indicates that the entire request body has been read and is ready for processing.

28. what does res.writeHead() do in a raw http server ?

res.writeHead() is used to send the HTTP response headers to the client. It allows you to specify the status code, status message, and any additional headers that should be included in the response. This method must be called before sending the response body with res.write() or res.end().

29. what does process.argv[2] contain when you run node script.js hello world ?

process.argv[2] will contain the string 'hello' when you run node script.js hello world. The process.argv array contains the command-line arguments passed to the Node.js process, where process.argv[0] is the path to the Node.js executable, process.argv[1] is the path to the script being executed, and process.argv[2] and onwards are the additional arguments provided by the user.

30. what does process.cwd() return in node.js ?

process.cwd() returns the current working directory of the Node.js process. It provides the absolute path to the directory from which the Node.js process was launched.

31. what fundamental problem does express solve that the raw http module has with routing ?

    Express solves the fundamental problem of routing in the raw HTTP module by providing a more intuitive and flexible way to define routes and handle different HTTP methods (GET, POST, etc.) for specific paths. The raw HTTP module requires manual parsing of the request URL and method to determine how to respond, while Express allows you to define routes using a simple syntax that abstracts away these details, making it easier to build complex web applications with clean and maintainable code.

32. internally, how does express middleware registered with app.use() and app.get() ?

    Internally, Express middleware registered with app.use() and app.get() is stored in a stack of middleware functions. When a request is received, Express processes this stack in order, executing each middleware function that matches the request path and method. Middleware functions can modify the request and response objects, and they can either end the response or pass control to the next middleware in the stack using the next() function. This allows for a flexible and modular approach to handling requests and responses in an Express application.

33. where in the middleware stack should a centralized error handling middleware be placed ?

    A centralized error handling middleware should be placed at the end of the middleware stack, after all other middleware and route handlers. This ensures that it can catch and handle any errors that occur during the processing of requests by the preceding middleware and route handlers. In Express, an error handling middleware is defined with four parameters (err, req, res, next) and is designed to catch errors passed to next(err) or thrown in synchronous code.

34. when you call next(error) inside a route handler , what happens ?

    When you call next(error) inside a route handler, Express will skip all remaining non-error-handling middleware and route handlers and will pass the error to the next error-handling middleware in the stack. This allows you to centralize error handling in your application, as the error will be caught by any middleware that is designed to handle errors (i.e., those with four parameters: err, req, res, next). If no error-handling middleware is found, Express will generate a default error response.

35. express's res.json() vs res.send() - what is the difference ?

    res.json() is specifically designed to send a JSON response. It converts the JavaScript object or array passed to it into a JSON string and sets the Content-Type header to application/json. It also handles circular references and other issues that can arise when converting complex objects to JSON.

    res.send() is a more general method for sending responses. It can send various types of content, including strings, buffers, objects, and arrays. If you pass an object or array to res.send(), it will automatically convert it to JSON and set the appropriate headers, but it can also send plain text or HTML if you pass a string. res.send() is more flexible, while res.json() is specifically optimized for sending JSON data.

36. what does express.static() do ?

    express.static() is a built-in middleware function in Express that serves static files such as HTML, CSS, JavaScript, images, and other assets. It takes a directory path as an argument and serves the files in that directory when requests are made to the corresponding URLs. For example, if you use app.use(express.static('public')), any file in the 'public' directory can be accessed via a URL that matches its path within that directory. This is commonly used to serve frontend assets in web applications.

37. what connection exists between Node.js EventEmitter and express/http request-reponse ?

    The connection between Node.js EventEmitter and Express/HTTP request-response is that both are built on top of the event-driven architecture of Node.js. In Express and the raw HTTP module, incoming requests are treated as events that trigger specific handlers (route handlers or middleware). The request and response objects in Express are instances of EventEmitter, allowing them to emit events such as 'data', 'end', and 'error' during the lifecycle of handling an HTTP request. This design allows for asynchronous processing of requests and efficient handling of multiple concurrent connections without blocking the event loop.

The app.use(express.urlencoded({ extended: true })) middleware in Express.js parses incoming URL-encoded form data (the default format sent by HTML forms with method="POST" and enctype="application/x-www-form-urlencoded"). It populates req.body with the parsed key‑value pairs.
