1. What is Next.js and how does it differ from a plain React application?

 - Next.js is a React framework that provides 

 - Server-Side Rendering (SSR)
 - Static Site Generation (SSG)
 - File-Based Routing
 - API Routes
 - Built-in CSS and Image Optimizationy

2. Explain the file‑based routing system in Next.js. How do you create a dynamic route like `/posts/[id]`?
 
 - In Next.js, the file-based routing system allows you to create routes by simply adding files to the `pages` directory. Each file corresponds to a route based on its name and location.

 - To create a dynamic route like `/posts/[id]`, you would create a file named `[id].js` (or `[id].tsx` for TypeScript) inside a folder named `posts` within the `pages` directory. The square brackets indicate that this part of the URL is dynamic and will be replaced with actual values when accessed.

 - For example, if you access `/posts/123`, the value `123` will be passed as a parameter to the page component, which can be accessed using Next.js's data fetching methods like `getStaticProps`, `getServerSideProps`, or `getStaticPaths`.

3. What are the different rendering methods available in Next.js (SSG, SSR, ISR, CSR)? Give a real‑world use case for each.

    - Server-Side Rendering (SSR): The page is rendered on the server for each request. Use case: A news website where content changes frequently and needs to be up-to-date on every visit.
    
    - Static Site Generation (SSG): The page is pre-rendered at build time and served as static HTML. Use case: A blog or documentation site where content doesn't change often and can be generated once.
    
    - Incremental Static Regeneration (ISR): Allows you to update static content after the site has been built without needing a full rebuild. Use case: An e-commerce product page that needs to update inventory status or pricing without rebuilding the entire site.
    
    - Client-Side Rendering (CSR): The page is rendered entirely in the browser using JavaScript. Use case: A dashboard or admin panel where user interactions and real-time updates are crucial, and SEO is not a concern.

4. How does `getStaticProps` work? When does it run, and can it be used with `getStaticPaths`?
 - `getStaticProps` : Fetch data once during build time and generate HTML in advance.
   - getStaticProps is used to fetch data before the page is built.
 - `getStaticPaths` : getStaticPaths is used with dynamic routes to tell Next.js.
   -  Which pages should be pre-generated at build time?”

5. Explain `getServerSideProps`. What happens on each request, and what are its performance implications?
    - `getServerSideProps` : Fetch fresh data from the server every time a user opens the page.

6. What is Incremental Static Regeneration (ISR)? How do you implement it and what problem does it solve?
    - Incremental Static Regeneration (ISR) allows you to update static content after the site has been built without needing a full rebuild.
    - To implement ISR, you can use the `revalidate` property in `getStaticProps` to specify how often the page should be re-generated. For example, `revalidate: 60` means the page will be re-generated at most once every 60 seconds.
    - ISR solves the problem of having to rebuild the entire site for every content update, allowing for more efficient updates while still benefiting from static generation.

7. How does the `next/image` component optimize images? What attributes like `sizes`, `priority`, and `quality` do?
 - `next/image` : next/image is a built-in component used to display optimized images.
 - sizes : "100vw 
 - priority : which should be loaded first.
 - quality : 1-100 (default 75) . higher quality means larger file size.

8. Describe how `next/link` differs from an anchor `<a>` tag. What is prefetching and how does it work in production?
  - `next/link` : it is a built-in component that enables client-side navigation between pages without reloading the entire website.
  - prefetching : allow brower to pre-load for better navigation.

9. What are API routes in Next.js? Can you build a full backend with them? Discuss limitations and best practices.
  - API Routes in Next.js allow you to build backend APIs inside the same Next.js project. They are good for small to medium applications, but large-scale systems may require a separate backend architecture.
  - add database connection , env , authentication etc.

10. How do you handle middleware in Next.js? Give examples of authentication, logging, or rewriting requests.
  - Middleware in Next.js allows you to run code before a request is completed. You can use it for tasks like authentication, logging, or rewriting requests.
  - Example of authentication middleware:
    ```javascript
    // middleware.ts
    import { NextResponse } from 'next/server';

    export function middleware(request) {
      const token = request.cookies.get('auth-token');
      if (!token) {
        return NextResponse.redirect('/login');
      }
      return NextResponse.next();
    }
    ```
  - This middleware checks for an authentication token in the cookies. If the token is missing, it redirects the user to the login page; otherwise, it allows the request to proceed.

11. Explain the purpose of `next.config.js`. What are some common configuration options (e.g., `images.domains`, `rewrites`, `redirects`)?
  - `next.config.js` : next.config.js is the configuration file in Next.js used to customize application behavior such as image domains, redirects, rewrites, environment variables, and build settings.
  - images.domains : Allows external image sources for next/image.
  - rewrites : Change route internally without changing browser URL.
  - redirects : Automatically redirect users from one URL to another.

12. What is the `_app.tsx` file used for? How would you add global CSS or a global layout there?
  - _app.tsx is the main parent component for all pages in Next.js.
  - _app.tsx is the root component in Next.js Pages Router used to apply global CSS, layouts, providers, and shared logic across all pages.
  - To add global CSS, you can import the CSS file at the top of _app.tsx:
    ```javascript
    // _app.tsx
    import '../styles/global.css';

    function MyApp({ Component, pageProps }) {
      return <Component {...pageProps} />;
    }

    export default MyApp;
    ```
13. What is the `_document.tsx` file? When should you customize it, and what should you avoid doing inside it?
  - In Next.js, _document.tsx is used to customize the main HTML structure of the application.
  - _document.tsx controls the overall HTML page structure like <html> and <body>.
  - _document.tsx is a special Next.js file used to customize the application's HTML and body structure. It should only be used for global document-level changes and not for React logic or data fetching.

14. How does Next.js handle code splitting? Describe automatic chunking and how the `next/dynamic` component enables lazy loading.

  - Loading only the required JavaScript instead of loading the whole application at once.
  - automatic chunking : Next.js automatically splits each page into separate chunks (small JS files).
  - `next/dynamic` : Used to load components only when needed.
  - next/dynamic loads heavy components lazily to improve speed.
  - Next.js automatically performs code splitting by creating separate JavaScript chunks for each page. The next/dynamic component enables lazy loading so heavy components are loaded only when needed, improving performance.

15. What are environment variables in Next.js? How do you expose them to the browser vs. keep them server‑only?
  - Environment variables in Next.js are used to store configuration and sensitive values. Variables prefixed with NEXT_PUBLIC_ are exposed to the browser, while others remain server-only.
  - To keep environment variables server-only, simply define them without the NEXT_PUBLIC_ prefix in your .env file. For example:
    ```
    DATABASE_URL=your_database_url
    API_KEY=your_api_key
    ```
16. How can you implement authentication in Next.js? Compare patterns like JWT with HTTP‑only cookies vs. storing tokens in memory.

  - Verifying user identity before giving access to protected pages or APIs.
  - JWT with HTTP-only cookies : Store the JWT token in an HTTP-only cookie to prevent access from JavaScript, enhancing security against XSS attacks. The server can read the cookie on each request to authenticate the user.
  - Storing tokens in memory : Store the token in a React state or context. This approach is simpler but less secure, as the token can be accessed by JavaScript and is vulnerable to XSS attacks. It also requires re-authentication on page refresh since the token is not persisted.

17. Explain how to protect API routes and pages using middleware or custom authentication helpers.

  - To protect API routes and pages in Next.js, you can use middleware to check for authentication before allowing access. For example, you can create a middleware function that checks for a valid JWT token in the request headers or cookies. If the token is valid, the request proceeds; otherwise, it redirects to a login page or returns an unauthorized response.

  - Example of protecting an API route with middleware:
    ```javascript
    // middleware.ts
    import { NextResponse } from 'next/server';

    export function middleware(request) {
      const token = request.cookies.get('auth-token');
      if (!token) {
        return NextResponse.redirect('/login');
      }
      return NextResponse.next();
    }
    ```

  - In this example, the middleware checks for an authentication token in the cookies. If the token is missing, it redirects the user to the login page; otherwise, it allows the request to proceed. You can apply this middleware to specific routes or globally depending on your application's needs.

18. What is the `next/head` component? How does it differ from directly modifying the document head?
  - `next/head` : next/head is a built-in component that allows you to modify the document head (e.g., title, meta tags) on a per-page basis in Next.js.
  - next/head is used to manage the document head for each page, allowing you to set titles, meta tags, and other head elements dynamically. It differs from directly modifying the document head because it integrates with Next.js's rendering process, ensuring that head changes are properly handled during server-side rendering and client-side navigation. Directly modifying the document head using JavaScript can lead to issues with SEO and may not work correctly with server-side rendering.
19. How do you deploy a Next.js application to a production environment? List platforms (Vercel, Netlify, AWS, etc.) and their specific considerations.

  - Vercel : Vercel is the company behind Next.js and offers seamless deployment with built-in support for Next.js features. It provides automatic scaling, serverless functions, and global CDN.
  - Netlify : Netlify also supports Next.js deployments, but you may need to configure build settings and environment variables manually. It offers features like continuous deployment and serverless functions.
  - AWS : Deploying to AWS can be done using services like AWS Amplify or Elastic Beanstalk. This approach may require more configuration and management compared to Vercel or Netlify, but it offers greater flexibility and control over the infrastructure.

  When deploying a Next.js application, consider factors such as ease of deployment, scalability, performance optimizations (like image optimization), and integration with other services (e.g., databases, authentication). Vercel is often the preferred choice for Next.js applications due to its tight integration and optimized performance for Next.js features.

20. What are fallback options in `getStaticPaths` (`fallback: false`, `true`, `'blocking'`)? Explain when to use each.

  - `fallback: false` : Only the paths returned by getStaticPaths will be pre-rendered. If a user tries to access a path that was not returned, they will see a 404 page. Use this when you have a small number of pages and want to ensure all pages are pre-rendered at build time.

  - `fallback: true` : The paths returned by getStaticPaths will be pre-rendered, but other paths will be generated on-demand when requested. The first request to an ungenerated path will show a fallback version of the page (e.g., a loading state) until the actual page is generated. Use this when you have a large number of pages or frequently changing content.

  - `fallback: 'blocking'` : Similar to `true`, but instead of showing a fallback page, Next.js will block the request until the page is generated. This means users won't see a loading state, but it may result in longer wait times for the first request to an ungenerated path. Use this when you want to ensure users see the fully rendered page without any loading states, and you can tolerate longer initial load times for new pages.

21. How does Next.js support i18n (internationalization) out of the box? Describe the routing, locale detection, and domain‑based locale configuration.

  - Next.js has built-in support for internationalization (i18n) that allows you to easily create multilingual applications. It provides features such as automatic locale detection, routing based on locales, and domain-based locale configuration.
  - Routing: Next.js automatically generates routes for each locale based on the file structure in the `pages` directory. For example, if you have a page at `pages/index.js`, it will be available at `/en` for English and `/fr` for French if those locales are configured.
  - Locale Detection: Next.js can automatically detect the user's preferred language based on their browser settings or a cookie. This allows you to serve the appropriate locale without requiring users to manually select it.
  - Domain-Based Locale Configuration: You can configure Next.js to serve different locales based on the domain or subdomain. For example, you could serve English content on `example.com` and French content on `fr.example.com` by setting up the appropriate locale configuration in `next.config.js`.

22. What is the `next/script` component? How do you control script loading strategies (`beforeInteractive`, `afterInteractive`, `lazyOnload`)?

  - `next/script` : next/script is a built-in component that allows you to load external scripts in a Next.js application with optimized loading strategies.
  - `beforeInteractive` : Loads the script before the page becomes interactive. Use this for critical scripts that are necessary for the initial rendering of the page.
  - `afterInteractive` : Loads the script after the page has become interactive. This is suitable for scripts that are not essential for the initial render but are needed soon after (e.g., analytics).
  - `lazyOnload` : Loads the script lazily during idle time, which can help improve performance by deferring non-critical scripts until the browser is idle.

  By using these loading strategies, you can optimize the performance of your Next.js application by ensuring that critical scripts are loaded at the right time while deferring less important ones.

23. Explain how to build a custom server with Express and Next.js. When would you need this approach?

  - Building a custom server with Express and Next.js allows you to have more control over the server-side logic, such as handling custom routes, middleware, or integrating with other backend services. You would need this approach when you have specific requirements that cannot be easily achieved with Next.js's built-in API routes or when you want to use Express's features for handling requests and responses.

24. What is the difference between client‑side navigation and traditional full‑page navigation in Next.js? How does the router work?

  - Client-side navigation in Next.js allows users to navigate between pages without a full page reload, providing a smoother and faster user experience. This is achieved using the `next/link` component, which intercepts clicks on links and uses the Next.js router to load the new page's content dynamically.

  - Traditional full-page navigation involves the browser making a new request to the server for each page, resulting in a complete reload of the page. This can lead to slower navigation and a less seamless user experience.

  - The Next.js router works by managing the application's routes and handling client-side navigation. When a user clicks on a link created with `next/link`, the router intercepts the click event, prevents the default browser behavior, and loads the new page's content using JavaScript. This allows for faster transitions between pages without needing to reload the entire application.

25. How do you handle error boundaries in Next.js? What are the built‑in pages `404.js`, `500.js`, and the new `global-error.js`?


  - Error boundaries in Next.js can be implemented using React's error boundary feature. You can create a component that implements the `componentDidCatch` lifecycle method to catch errors in the component tree and display a fallback UI.

  - Next.js provides built-in error pages for common HTTP status codes. The `404.js` page is displayed when a user tries to access a route that does not exist, while the `500.js` page is shown when there is an internal server error. The new `global-error.js` page can be used to catch and handle errors globally across the application, providing a consistent error handling experience for users. You can customize these pages to match your application's design and provide helpful information to users when errors occur.

26. What are Middleware matchers? Write an example that runs middleware only on specific routes.

  - Middleware matchers in Next.js allow you to specify which routes should trigger the execution of a middleware function. This is useful for applying middleware logic only to certain parts of your application, such as authentication checks on protected routes.

  - Example of using middleware matchers:
    ```javascript
    // middleware.ts
    import { NextResponse } from 'next/server';

    export function middleware(request) {
      const token = request.cookies.get('auth-token');
      if (!token) {
        return NextResponse.redirect('/login');
      }
      return NextResponse.next();
    }

    export const config = {
      matcher: ['/dashboard/:path*', '/profile/:path*'], // Apply middleware only to these routes
    };
    ```

  - In this example, the middleware will only run for routes that start with `/dashboard` or `/profile`, allowing you to protect those specific areas of your application while leaving other routes unaffected.
  
27. How does Next.js support Tailwind CSS or other CSS‑in‑JS solutions? What about global styles and CSS Modules?

  - Next.js supports Tailwind CSS and other CSS-in-JS solutions through its built-in CSS support. You can easily integrate Tailwind CSS by installing it and configuring it in your project. For global styles, you can import a CSS file in the `_app.tsx` file, which will apply the styles globally across all pages. For component-level styles, Next.js supports CSS Modules, allowing you to create scoped styles that only apply to specific components by naming your CSS files with the `.module.css` extension. This helps prevent style conflicts and keeps your styles organized.

28. Explain the concept of “static exports” (`next export`). When would you use it and what features become unavailable?

  - Static exports in Next.js allow you to export your application as a static site, which can be hosted on any static hosting service. This is done using the `next export` command, which generates static HTML files for each page in your application.

  - You would use static exports when you want to deploy your Next.js application to a static hosting service or when you want to serve a simple static site without the need for server-side rendering or API routes.

  - When using static exports, certain features of Next.js become unavailable, such as server-side rendering (SSR), API routes, and dynamic routing with `getServerSideProps`. This is because the exported site is purely static and does not have a server to handle dynamic requests or generate content on the fly.

29. How do you optimize performance in Next.js? Mention image optimization, script loading, font optimization, and bundle analysis.

  - Image Optimization: Use the `next/image` component to automatically optimize images for faster loading and better performance.
  - Script Loading: Use the `next/script` component to control when and how external scripts are loaded, optimizing for performance by deferring non-critical scripts.
  - Font Optimization: Use the built-in font optimization features in Next.js to load fonts efficiently and reduce layout shifts.
  - Bundle Analysis: Use tools like `next-bundle-analyzer` to analyze your application's bundle size and identify areas for optimization, such as removing unused dependencies or splitting code more effectively.

30. What are React Server Components (RSC) in the context of Next.js 13+? How do they differ from client components and what benefits do they bring?

  - React Server Components (RSC) are a new feature in Next.js 13+ that allow you to render components on the server without sending their code to the client. This means that server components can fetch data and perform server-side logic without impacting the client bundle size.

  - RSC differ from client components in that they are rendered entirely on the server and do not have access to browser APIs or client-side state. This allows for improved performance and reduced bundle sizes, as only the necessary code is sent to the client.

  - Benefits of RSC include faster initial load times, improved SEO, and better performance for users with slower network connections, as they only receive the rendered HTML instead of the full JavaScript code for those components.

---

## **TypeScript (30 questions)**

1. What is TypeScript and why would you use it over plain JavaScript?
  - TypeScript is a statically typed superset of JavaScript that adds optional type annotations and compile-time type checking. It helps catch errors early in the development process, improves code readability, and provides better tooling support (e.g., autocompletion, refactoring). TypeScript can enhance developer productivity and maintainability, especially in larger codebases or when working in teams.

2. Explain the difference between `interface` and `type` in TypeScript. When would you choose one over the other?

  - `Type` : type is used to create a custom datatype.
  - `Interface` : interface is used to define the shape of an object.
  -  Type use : Object creation , Extend another type , Can create union types , Can create tuples , not use in Declaration merging , Mostly used for complex types.
  - Interface use : Object creation , Extend another type , Can not create union types , Can not create tuples , Declaration merging , Mostly used for Object structures / OOP

3. What is type inference? Give an example where TypeScript infers a type and where you must explicitly annotate it.
  - Type infernce is the ability of TypeScript to automatically determine the type of a variable based on its value. For example:
    ```typescript
    let message = "Hello, TypeScript!"; // TypeScript infers the type as string
    ```
  - In some cases, you may need to explicitly annotate a type, such as when the type cannot be inferred or when you want to provide more specific information. For example:
    ```typescript
    let message: string = "Hello, TypeScript!";
    ```

4. How do you define a type for an object with known and unknown properties? (e.g., index signatures)
  - You can define a type for an object with known and unknown properties using index signatures. An index signature allows you to specify the type of properties that are not explicitly defined in the object. For example:
    ```typescript
    interface User {
      name: string; // known property
      age: number; // known property
      [key: string]: any; // unknown properties
    }
    ```
  - In this example, the `User` interface has two known properties (`name` and `age`) and an index signature that allows for any additional properties with string keys and values of any type.

5. What are union types and intersection types? Provide examples of each.
  - Union Types: A union type allows a variable to be one of several types. For example:
    ```typescript
    type StringOrNumber = string | number;
    let value: StringOrNumber;
    value = "Hello"; // valid
    value = 42; // valid
    ```

  - Intersection Types: An intersection type combines multiple types into one. For example:
    ```typescript
    interface A {
      a: string;
    }
    
    interface B {
      b: number;
    }
    
    type AB = A & B;
    
    const obj: AB = {
      a: "Hello",
      b: 42
    };
    ```

  - In this example, `AB` is an intersection type that requires both properties `a` and `b` to be present in the object.

6. Explain type narrowing. Write code that uses `typeof`, `instanceof`, and an `in` operator to narrow types.

  - Type narrowing is the process of refining a variable's type based on certain conditions or checks. This allows TypeScript to provide more accurate type information and catch potential errors.

  - Using `typeof`:
    ```typescript
    function process(value: string | number) {
      if (typeof value === "string") {
        console.log("Value is a string:", value.toUpperCase());
      } else {
        console.log("Value is a number:", value.toFixed(2));
      }
    }
    ```

  - Using `instanceof`:
    ```typescript
    class Dog {
      bark() {
        console.log("Woof!");
      }
    }

    class Cat {
      meow() {
        console.log("Meow!");
      }
    }

    function makeSound(animal: Dog | Cat) {
      if (animal instanceof Dog) {
        animal.bark();
      } else if (animal instanceof Cat) {
        animal.meow();
      }
    }
    ```

  - Using `in` operator:
    ```typescript
    interface Square {
      kind: "square";
      size: number;
    }

    interface Circle {
      kind: "circle";
      radius: number;
    }

    type Shape = Square | Circle;

    function area(shape: Shape) {
      if ("size" in shape) {
        return shape.size * shape.size; // area of square
      } else if ("radius" in shape) {
        return Math.PI * shape.radius * shape.radius; // area of circle
      }
    }
    ```

  - In these examples, we use `typeof`, `instanceof`, and the `in` operator to narrow down the types of variables and perform type-specific operations safely.

7. What are type guards? Show how to create a user‑defined type guard using a function.

  - Type guards are functions that allow you to check the type of a variable at runtime and narrow its type within a specific block of code. A user-defined type guard is a function that returns a boolean indicating whether a variable is of a certain type.

  - Example of a user-defined type guard:
    ```typescript
    interface Fish {
      swim(): void;
    }

    interface Bird {
      fly(): void;
    }

    function isFish(pet: Fish | Bird): pet is Fish {
      return (pet as Fish).swim !== undefined;
    }

    const pet: Fish | Bird = { swim: () => console.log("Swimming") };

    if (isFish(pet)) {
      pet.swim(); // TypeScript knows pet is a Fish here
    } else {
      pet.fly(); // TypeScript knows pet is a Bird here
    }
    ```

  - In this example, the `isFish` function is a user-defined type guard that checks if the `pet` variable has the `swim` method, which indicates that it is of type `Fish`. This allows TypeScript to narrow the type of `pet` within the respective blocks of code.
8. What is the `unknown` type? How is it different from `any` and why is it safer?

  - The `unknown` type is a type-safe counterpart to `any`. It represents any value but requires explicit type checking before you can perform operations on it. Unlike `any`, which allows you to perform any operation without type checking, `unknown` forces you to narrow the type before using it, making it safer and preventing potential runtime errors.

  - Example:
    ```typescript
    let value: unknown = "Hello, TypeScript!";

    // This will cause a compile-time error because 'value' is of type 'unknown'
    // console.log(value.toUpperCase());

    // To use 'value', we need to narrow its type first
    if (typeof value === "string") {
      console.log(value.toUpperCase()); // Now it's safe to call string methods
    }
    ```

  - In this example, we cannot directly call `toUpperCase()` on `value` because it is of type `unknown`. We must first check if it is a string, which ensures that we are performing operations on the correct type and prevents potential errors at runtime.
9. Describe the `never` type. In what practical scenarios does it appear (e.g., exhaustive checks, unreachable code)?

  - The `never` type represents values that never occur. It is used to indicate that a function will never return (e.g., it throws an error or has an infinite loop) or that a variable can never have a value. It is often used in scenarios like exhaustive checks in switch statements or to mark unreachable code.

  - Example of exhaustive checks:
    ```typescript
    type Shape = "circle" | "square";

    function area(shape: Shape) {
      switch (shape) {
        case "circle":
          return Math.PI * 1 * 1; // area of circle with radius 1
        case "square":
          return 1 * 1; // area of square with side length 1
        default:
          const _exhaustiveCheck: never = shape; // This will cause a compile-time error if a new shape is added without handling it
          return _exhaustiveCheck;
      }
    }
    ```

  - In this example, if we add a new shape to the `Shape` type without updating the `area` function, TypeScript will throw a compile-time error at the line where we assign `shape` to `_exhaustiveCheck`, indicating that there is an unhandled case in the switch statement. This helps ensure that all possible cases are accounted for and prevents bugs from unhandled scenarios.

10. What are generics? Write a generic identity function and a generic function that extracts a property value from an object.

  - Generics are a powerful feature in TypeScript that allow you to create reusable components and functions that can work with any data type while still maintaining type safety. They enable you to write code that can operate on different types without sacrificing the benefits of static typing.

  - Example of a generic identity function:
    ```typescript
    function identity<T>(arg: T): T {
      return arg;
    }

    const result1 = identity<string>("Hello, TypeScript!"); // result1 is of type string
    const result2 = identity<number>(42); // result2 is of type number
    ```

  - Example of a generic function that extracts a property value from an object:
    ```typescript
    function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
      return obj[key];
    }

    const person = { name: "Alice", age: 30 };
    const name = getProperty(person, "name"); // name is of type string
    const age = getProperty(person, "age"); // age is of type number
    ```

  - In these examples, the `identity` function is a simple generic function that returns the argument it receives, while the `getProperty` function uses generics to extract a property value from an object in a type-safe manner. The use of generics allows these functions to work with any data type while ensuring that the types are correctly inferred and checked at compile time.

11. How do you constrain a generic with `extends`? Provide an example that ensures the generic has a `.length` property.

  - You can constrain a generic type using the `extends` keyword to specify that the generic must satisfy certain conditions. For example, if you want to ensure that a generic type has a `.length` property, you can create an interface that defines this requirement and then use it as a constraint.

  - Example:
    ```typescript
    interface HasLength {
      length: number;
    }

    function logLength<T extends HasLength>(arg: T): void {
      console.log(arg.length);
    }

    logLength("Hello, TypeScript!"); // Works because string has a length property
    logLength([1, 2, 3]); // Works because arrays have a length property
    // logLength(42); // Error: number does not have a length property
    ```

  - In this example, the `logLength` function is defined with a generic type `T` that extends the `HasLength` interface. This means that any type passed to `logLength` must have a `length` property. The function can safely access `arg.length` without causing a compile-time error, while trying to pass a type that does not have a `length` property (like a number) will result in a compile-time error, ensuring type safety.

12. Explain mapped types. Write a mapped type that makes all properties of an object read‑only.

  - Mapped types in TypeScript allow you to create new types by transforming existing types. They are defined using the `keyof` operator and can be used to apply a transformation to each property of a type.

  - Example of a mapped type that makes all properties of an object read-only:
    ```typescript
    type Readonly<T> = {
      readonly [P in keyof T]: T[P];
    };

    interface User {
      name: string;
      age: number;
    }

    type ReadonlyUser = Readonly<User>;

    const user: ReadonlyUser = {
      name: "Alice",
      age: 30
    };

    // user.name = "Bob"; // Error: Cannot assign to 'name' because it is a read-only property
    ```

  - In this example, the `Readonly` mapped type takes a generic type `T` and creates a new type where each property is marked as `readonly`. The `ReadonlyUser` type is created by applying the `Readonly` mapped type to the `User` interface, resulting in a type where all properties of `User` are read-only. This means that once a `ReadonlyUser` object is created, its properties cannot be modified, ensuring immutability.

13. What are conditional types? Write an example that returns `string` if the input is a number, otherwise `boolean`.

  - Conditional types in TypeScript allow you to create types that depend on a condition. They are defined using the `extends` keyword and a ternary-like syntax to specify the type based on whether the condition is true or false.

  - Example of a conditional type that returns `string` if the input is a number, otherwise `boolean`:
    ```typescript
    type IsNumber<T> = T extends number ? string : boolean;

    type Result1 = IsNumber<number>; // Result1 is of type string
    type Result2 = IsNumber<string>; // Result2 is of type boolean
    ```

  - In this example, the `IsNumber` conditional type checks if the generic type `T` extends `number`. If it does, it returns `string`; otherwise, it returns `boolean`. The resulting types for `Result1` and `Result2` demonstrate how the conditional type works based on the input type.

14. How does the `keyof` operator work? Show how to create a type‑safe `getProperty` function using `keyof` and generics.

  - The `keyof` operator in TypeScript is used to create a union type of the keys of a given type. It allows you to access the property names of an object type as a type itself.

  - Example of a type-safe `getProperty` function using `keyof` and generics:
    ```typescript
    function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
      return obj[key];
    }

    const person = { name: "Alice", age: 30 };
    const name = getProperty(person, "name"); // name is of type string
    const age = getProperty(person, "age"); // age is of type number
    // const invalid = getProperty(person, "invalidKey"); // Error: Argument of type '"invalidKey"' is not assignable to parameter of type '"name" | "age"'
    ```

  - In this example, the `getProperty` function takes an object `obj` of generic type `T` and a key `key` of generic type `K`, which is constrained to be one of the keys of `T` using `keyof`. The function returns the value corresponding to the specified key, and TypeScript ensures that the key is valid for the given object, providing type safety.

15. What are utility types? Explain `Partial<T>`, `Required<T>`, `Pick<T, K>`, `Omit<T, K>`, and `Record<K, T>`.

  - Utility types are built-in types in TypeScript that provide common type transformations. They help you manipulate and create new types based on existing ones.

  - `Partial<T>`: Makes all properties of type `T` optional.
    ```typescript
    interface User {
      name: string;
      age: number;
    }

    type PartialUser = Partial<User>; // { name?: string; age?: number }
    ```

  - `Required<T>`: Makes all properties of type `T` required (opposite of `Partial`).
    ```typescript
    interface User {
      name?: string;
      age?: number;
    }

    type RequiredUser = Required<User>; // { name: string; age: number }
    ```

  - `Pick<T, K>`: Creates a new type by picking a set of properties `K` from type `T`.
    ```typescript
    interface User {
      name: string;
      age: number;
      email: string;
    }

    type UserNameAndEmail = Pick<User, "name" | "email">; // { name: string; email: string }
    ```

  - `Omit<T, K>`: Creates a new type by omitting a set of properties `K` from type `T`.
    ```typescript
    interface User {
      name: string;
      age: number;
      email: string;
    }

    type UserWithoutEmail = Omit<User, "email">; // { name: string; age: number }
    ```

  - `Record<K, T>`: Constructs a type with a set of properties `K` of type `T`.
    ```typescript
    type PageInfo = {
      title: string;
    };

    type Page = "home" | "about" | "contact";

    const pageInfoRecord: Record<Page, PageInfo> = {
      home: { title: "Home Page" },
      about: { title: "About Us" },
      contact: { title: "Contact Us" },
    };
    ```

  - In this example, we use various utility types to manipulate the structure of our types in different ways, making it easier to create new types based on existing ones while maintaining type safety and reducing boilerplate code.

16. What is the difference between `readonly` and `const`? How can you make an array’s elements immutable?

  - `const` is a keyword used to declare variables that cannot be reassigned. It ensures that the variable itself cannot point to a different value, but it does not make the value immutable. For example, if you declare an array with `const`, you can still modify its contents:
    ```typescript
    const myArray = [1, 2, 3];
    myArray.push(4); // This is allowed
    ```

  - `readonly` is a modifier that can be applied to properties of an object or elements of an array to make them immutable. When you use `readonly`, you cannot change the value of the property or element after it has been assigned. For example:
    ```typescript
    interface ReadonlyArray {
      readonly [index: number]: number;
    }

    const myReadonlyArray: ReadonlyArray = [1, 2, 3];
    // myReadonlyArray[0] = 4; // Error: Cannot assign to '0' because it is a read-only property
    ```

  - To make an array's elements immutable, you can use the `ReadonlyArray` type or apply the `readonly` modifier to the array type:
    ```typescript
    const myImmutableArray: ReadonlyArray<number> = [1, 2, 3];
    // myImmutableArray.push(4); // Error: Property 'push' does not exist on type 'ReadonlyArray<number>'
    ```

  - In this example, we declare `myImmutableArray` as a `ReadonlyArray`, which prevents any modifications to its contents, ensuring that the elements of the array are immutable.


17. Explain declaration merging. How does it work with interfaces and namespaces?

  - Declaration merging is a feature in TypeScript that allows multiple declarations with the same name to be merged into a single declaration. This is particularly useful for interfaces and namespaces, where you can define multiple parts of the same interface or namespace across different files or sections of code.

  - For interfaces, if you declare an interface with the same name multiple times, TypeScript will merge their properties together:
    ```typescript
    interface User {
      name: string;
    }

    interface User {
      age: number;
    }

    const user: User = {
      name: "Alice",
      age: 30
    };
    ```

  - In this example, the two `User` interfaces are merged into a single interface that has both `name` and `age` properties.

  - For namespaces, if you declare a namespace with the same name multiple times, TypeScript will merge their contents together:
    ```typescript
    namespace MyNamespace {
      export function greet() {
        console.log("Hello!");
      }
    }

    namespace MyNamespace {
      export function farewell() {
        console.log("Goodbye!");
      }
    }

    MyNamespace.greet(); // Output: Hello!
    MyNamespace.farewell(); // Output: Goodbye!
    ```

  - In this example, the two `MyNamespace` declarations are merged, allowing both the `greet` and `farewell` functions to be part of the same namespace. Declaration merging helps organize code and allows for extending existing types without modifying the original declaration directly.

18. What are ambient declarations (`.d.ts` files)? When would you write one?

  - Ambient declarations, defined in `.d.ts` files, are used to describe the shape of existing JavaScript code that may not have been written in TypeScript. They provide type information for libraries, modules, or global variables that are not directly available in TypeScript. You would write an ambient declaration when you want to use a JavaScript library that does not have its own TypeScript definitions, or when you want to declare global variables or types that are used across your project.

  - Example of an ambient declaration:
    ```typescript
    // myLibrary.d.ts
    declare module "my-library" {
      export function doSomething(): void;
      export const version: string;
    }
    ```

  - In this example, we declare a module named "my-library" with a function `doSomething` and a constant `version`. This allows us to use "my-library" in our TypeScript code with proper type checking and autocompletion, even though the original library is written in JavaScript. Ambient declarations help bridge the gap between JavaScript and TypeScript, enabling developers to take advantage of TypeScript's features while working with existing JavaScript code.

19. How do you handle modules in TypeScript? Explain the difference between `import/export` and `namespace`.

  - In TypeScript, you can handle modules using the `import` and `export` syntax, which is based on the ES6 module system. This allows you to organize your code into separate files and reuse functionality across different parts of your application.

  - The `import/export` syntax is used to define and consume modules. You can export variables, functions, classes, or interfaces from a module and import them in another module:
    ```typescript
    // mathUtils.ts
    export function add(a: number, b: number): number {
      return a + b;
    }

    // main.ts
    import { add } from "./mathUtils";
    console.log(add(2, 3)); // Output: 5
    ```

  - On the other hand, `namespace` is an older way to organize code in TypeScript before the introduction of ES6 modules. Namespaces are used to group related code together under a single name, but they do not provide the same level of modularity and encapsulation as ES6 modules. Namespaces are typically used for organizing code within a single file or for legacy codebases:
    ```typescript
    namespace MathUtils {
      export function add(a: number, b: number): number {
        return a + b;
      }
    }

    console.log(MathUtils.add(2, 3)); // Output: 5
    ```

  - In modern TypeScript development, it is generally recommended to use the `import/export` syntax for better modularity and compatibility with JavaScript ecosystems, while namespaces are mostly used for legacy code or specific scenarios where module systems are not suitable.

20. What is the `satisfies` operator (introduced in TS 4.9)? Give a use case where it’s better than a type annotation.

  - The `satisfies` operator, introduced in TypeScript 4.9, is used to ensure that a value conforms to a specific type without changing the inferred type of the value. It allows you to check that an object satisfies a certain type while still retaining the original type information.

  - Use case where `satisfies` is better than a type annotation:
    ```typescript
    interface User {
      name: string;
      age: number;
    }

    const user = {
      name: "Alice",
      age: 30,
      email: "alice@example.com"
    } satisfies User;
    ```
21. Explain how TypeScript handles structural typing (duck typing). Provide an example where two seemingly different types are assignable.

  - TypeScript uses structural typing, also known as duck typing, which means that type compatibility is determined by the shape of the types rather than their explicit names. If two types have the same structure (i.e., they have the same properties with the same types), they are considered compatible and can be assigned to each other, even if they are defined as different types.

  - Example:
    ```typescript
    interface Point {
      x: number;
      y: number;
    }

    interface Coordinate {
      x: number;
      y: number;
    }

    const point: Point = { x: 10, y: 20 };
    const coordinate: Coordinate = point; // This is valid because Point and Coordinate have the same structure
    ```

  - In this example, `Point` and `Coordinate` are two different interfaces, but since they have the same properties (`x` and `y` of type `number`), TypeScript considers them compatible. Therefore, we can assign a `Point` object to a variable of type `Coordinate` without any issues. This illustrates how TypeScript's structural typing allows for flexibility in type assignments based on the shape of the data rather than its explicit type name.

22. What are template literal types? Write a type that matches any string starting with “get” followed by a capital letter.
  - Template literal types in TypeScript allow you to create new string types by combining literal types with placeholders. They are defined using backticks and can include expressions that evaluate to string literals.

  - Example of a template literal type that matches any string starting with "get" followed by a capital letter:
    ```typescript
    type GetMethod = `get${Capitalize<string>}`;

    const validMethod1: GetMethod = "getUser"; // Valid
    const validMethod2: GetMethod = "getData"; // Valid
    // const invalidMethod: GetMethod = "fetchUser"; // Error: Type '"fetchUser"' is not assignable to type 'GetMethod'
    ```

  - In this example, the `GetMethod` type is defined as a template literal type that requires the string to start with "get" followed by a capital letter (using the `Capitalize` utility type). This allows us to enforce a specific naming convention for method names while still providing flexibility in the rest of the string.

23. How can you use `as const` to create readonly literals and narrow inference? Show an example.

  - The `as const` assertion in TypeScript is used to create readonly literals and narrow the type inference of a value. When you use `as const`, TypeScript infers the most specific type for the value, making it immutable and preventing any modifications.

  - Example:
    ```typescript
    const directions = ["up", "down", "left", "right"] as const;

    // The type of 'directions' is now readonly and narrowed to the specific string literals
    type Direction = typeof directions[number]; // 'up' | 'down' | 'left' | 'right'

    function move(direction: Direction) {
      console.log(`Moving ${direction}`);
    }

    move("up"); // Valid
    move("down"); // Valid
    // move("forward"); // Error: Argument of type '"forward"' is not assignable to parameter of type 'Direction'
    ```

  - In this example, we declare an array of directions and use `as const` to make it a readonly tuple. This allows TypeScript to infer the type of `directions` as a tuple of specific string literals rather than a general array of strings. The `Direction` type is then defined as a union of those specific string literals, ensuring that only valid directions can be passed to the `move` function, providing better type safety.

24. What are enums? Compare numeric enums, string enums, and const enums. What are the pitfalls of using enums?

  - Enums in TypeScript are a way to define a set of named constants. They can be numeric, string, or const enums, each with its own characteristics.

  - Numeric Enums: These are the default type of enums where each member is assigned a numeric value starting from 0. You can also assign specific values to members.
    ```typescript
    enum Direction {
      Up,
      Down,
      Left,
      Right
    }
    ```

  - String Enums: In string enums, each member is assigned a string value. This can be useful for better readability and debugging.
    ```typescript
    enum Direction {
      Up = "UP",
      Down = "DOWN",
      Left = "LEFT",
      Right = "RIGHT"
    }
    ```

  - Const Enums: Const enums are a special kind of enum that is completely removed during compilation. They are inlined at the usage sites, which can lead to better performance but also means they cannot be used in certain contexts (e.g., they cannot have computed members).
    ```typescript
    const enum Direction {
      Up,
      Down,
      Left,
      Right
    }
    ```

  - Pitfalls of using enums include:
    - Enums can lead to larger compiled code if not used carefully, especially with numeric enums that generate additional code for reverse mapping.
    - String enums can be more verbose and may require more maintenance if the values need to change.
    - Const enums cannot be used in all contexts and may lead to issues if you try to use them with computed members or in certain type annotations.
    - Enums are not tree-shakeable, meaning that if you import an enum, all of its members will be included in the final bundle, even if you only use one member.

  - Overall, while enums can provide a convenient way to define a set of related constants, it's important to consider their implications on code size and maintainability when deciding whether to use them in your TypeScript projects.

25. Explain how to use the `infer` keyword within conditional types. Write a type that extracts the return type of a function.

  - The `infer` keyword in TypeScript is used within conditional types to introduce a type variable that can be inferred from the context. It allows you to extract types from other types, such as the return type of a function.

  - Example of a type that extracts the return type of a function:
    ```typescript
    type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

    // Example usage:
    function exampleFunction(): string {
      return "Hello, TypeScript!";
    }

    type ExampleReturnType = ReturnType<typeof exampleFunction>; // ExampleReturnType is inferred as string
    ```

  - In this example, the `ReturnType` type takes a generic type `T` and checks if it extends a function type. If it does, it uses `infer R` to capture the return type of the function and returns it. If `T` is not a function, it returns `never`. When we use `ReturnType<typeof exampleFunction>`, TypeScript infers that the return type of `exampleFunction` is `string`, and thus `ExampleReturnType` is assigned the type `string`. This technique allows us to create flexible and reusable types that can extract specific information from other types based on their structure.

26. How do you configure the TypeScript compiler? List important `tsconfig.json` options (`target`, `module`, `strict`, `lib`, etc.).

  - The TypeScript compiler is configured using a `tsconfig.json` file, which specifies the root files and the compiler options required to compile the project. Some important options in `tsconfig.json` include:

    - `target`: Specifies the JavaScript language version for the output code (e.g., `ES5`, `ES6`, `ESNext`).
    - `module`: Determines the module system to use in the output (e.g., `CommonJS`, `ESNext`, `AMD`).
    - `strict`: Enables all strict type-checking options, providing a more rigorous type system.
    - `lib`: Specifies a list of library files to include in the compilation (e.g., `["DOM", "ES2015"]`).
    - `outDir`: Specifies the output directory for compiled JavaScript files.
    - `rootDir`: Specifies the root directory of input files.
    - `esModuleInterop`: Enables compatibility with CommonJS modules by allowing default imports from modules that do not have a default export.
    - `forceConsistentCasingInFileNames`: Ensures that file names are treated as case-sensitive, preventing issues on case-insensitive file systems.
    - `noImplicitAny`: Raises an error when a variable is implicitly assigned the type `any`.
    - `strictNullChecks`: Ensures that values cannot be null or undefined unless explicitly allowed.

  - Example of a simple `tsconfig.json`:
    ```json
    {
      "compilerOptions": {
        "target": "ES6",
        "module": "CommonJS",
        "strict": true,
        "lib": ["DOM", "ES2015"],
        "outDir": "./dist",
        "rootDir": "./src",
        "esModuleInterop": true,
        "forceConsistentCasingInFileNames": true,
        "noImplicitAny": true,
        "strictNullChecks": true
      },
      "include": ["src/**/*"],
      "exclude": ["node_modules"]
    }
    ```

  - In this example, we configure the TypeScript compiler to target ES6, use CommonJS modules, enable strict type checking, include specific libraries, and specify input and output directories. This configuration helps ensure that our TypeScript code is compiled correctly and adheres to best practices for type safety and compatibility.

27. What is the difference between `import type` and regular `import`? When should you use each?

  - The `import type` syntax in TypeScript is used to import only types from a module, while regular `import` can import both types and values (e.g., functions, classes, constants). The `import type` syntax is useful for optimizing the compiled JavaScript code by ensuring that only type information is imported, which can help reduce the size of the output when the imported module contains a lot of runtime code.

  - You should use `import type` when you only need to import types and do not require any runtime values from the module. This can improve performance and reduce the bundle size in cases where the module has a significant amount of code that is not needed at runtime.

  - Example:
    ```typescript
    // types.ts
    export interface User {
      name: string;
      age: number;
    }

    export function getUser(): User {
      return { name: "Alice", age: 30 };
    }

    // main.ts
    import type { User } from "./types"; // Importing only the type
    import { getUser } from "./types"; // Importing the function

    const user: User = getUser(); // Using the imported type and function
    ```

  - In this example, we use `import type` to import only the `User` interface from the `types` module, while we use a regular `import` to bring in the `getUser` function. This allows us to keep our imports organized and optimize our code by only importing what we need for type checking versus runtime execution.

28. How can you extend a third‑party library’s types via module augmentation? Give a concrete example with an Express request object.

  - Module augmentation in TypeScript allows you to extend the types of a third-party library without modifying the original type definitions. This is done by declaring a module with the same name as the library and adding new properties or methods to the existing types.

  - Example of extending the Express request object:
    ```typescript
    // express.d.ts (or any .d.ts file in your project)
    import "express";

    declare module "express" {
      export interface Request {
        user?: {
          id: string;
          name: string;
        };
      }
    }
    ```

  - In this example, we are augmenting the `Request` interface from the Express library by adding an optional `user` property. This allows us to attach user information to the request object in our Express application while still maintaining type safety. Now, when we access `req.user` in our Express routes, TypeScript will recognize it as an object with `id` and `name` properties, providing better type checking and autocompletion.

29. What are decorators in TypeScript? What stage are they in, and how are they used (e.g., in NestJS or Angular)?

  - Decorators in TypeScript are a special kind of declaration that can be attached to classes, methods, properties, or parameters to modify their behavior. They are currently in the experimental stage and are based on a proposal for JavaScript decorators. Decorators are widely used in frameworks like NestJS and Angular to provide metadata and enhance the functionality of classes and their members.

  - In NestJS, decorators are used to define controllers, services, and other components. For example:
    ```typescript
    import { Controller, Get } from '@nestjs/common';

    @Controller('users')
    export class UserController {
      @Get()
      findAll() {
        return 'This action returns all users';
      }
    }
    ```

  - In Angular, decorators are used to define components, directives, and services. For example:
    ```typescript
    import { Component } from '@angular/core';

    @Component({
      selector: 'app-user',
      template: '<h1>User Component</h1>'
    })
    export class UserComponent {
      // Component logic here
    }
    ```

  - In both examples, the `@Controller` and `@Component` decorators are used to provide metadata about the class they decorate. This allows the framework to understand how to handle these classes and their members, enabling features like dependency injection, routing, and more. Decorators can also be used to modify the behavior of methods or properties by adding additional logic before or after their execution.

30. Explain how to set up TypeScript with React: handling `.tsx` files, typing props, `useState`, `useRef`, and event handlers.

  - To set up TypeScript with React, you need to create a React project and configure it to use TypeScript. You can do this using Create React App with the TypeScript template:
    ```bash
    npx create-react-app my-app --template typescript
    ```

  - This will create a new React project with TypeScript support, allowing you to use `.tsx` files for your components.

  - Typing props in a React component can be done by defining an interface for the props and using it as the type for the component's props:
    ```tsx
    import React from 'react';

    interface UserProps {
      name: string;
      age: number;
    }

    const User: React.FC<UserProps> = ({ name, age }) => {
      return (
        <div>
          <h1>{name}</h1>
          <p>Age: {age}</p>
        </div>
      );
    };

    export default User;
    ```

  - For `useState`, you can specify the type of the state variable:
    ```tsx
    import React, { useState } from 'react';

    const Counter: React.FC = () => {
      const [count, setCount] = useState<number>(0);

      return (
        <div>
          <p>Count: {count}</p>
          <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
      );
    };

    export default Counter;
    ```

  - For `useRef`, you can specify the type of the ref:
    ```tsx
    import React, { useRef } from 'react';

    const InputFocus: React.FC = () => {
      const inputRef = useRef<HTMLInputElement>(null);

      const focusInput = () => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      };

      return (
        <div>
          <input ref={inputRef} type="text" />
          <button onClick={focusInput}>Focus Input</button>
        </div>
      );
    };

    export default InputFocus;
    ```

  - For event handlers, you can specify the type of the event:
    ```tsx
    import React from 'react';

    const ClickButton: React.FC = () => {
      const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>