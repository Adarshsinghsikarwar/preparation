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
2. Explain the difference between `interface` and `type` in TypeScript. When would you choose one over the other?
3. What is type inference? Give an example where TypeScript infers a type and where you must explicitly annotate it.
4. How do you define a type for an object with known and unknown properties? (e.g., index signatures)
5. What are union types and intersection types? Provide examples of each.
6. Explain type narrowing. Write code that uses `typeof`, `instanceof`, and an `in` operator to narrow types.
7. What are type guards? Show how to create a user‑defined type guard using a function.
8. What is the `unknown` type? How is it different from `any` and why is it safer?
9. Describe the `never` type. In what practical scenarios does it appear (e.g., exhaustive checks, unreachable code)?
10. What are generics? Write a generic identity function and a generic function that extracts a property value from an object.
11. How do you constrain a generic with `extends`? Provide an example that ensures the generic has a `.length` property.
12. Explain mapped types. Write a mapped type that makes all properties of an object read‑only.
13. What are conditional types? Write an example that returns `string` if the input is a number, otherwise `boolean`.
14. How does the `keyof` operator work? Show how to create a type‑safe `getProperty` function using `keyof` and generics.
15. What are utility types? Explain `Partial<T>`, `Required<T>`, `Pick<T, K>`, `Omit<T, K>`, and `Record<K, T>`.
16. What is the difference between `readonly` and `const`? How can you make an array’s elements immutable?
17. Explain declaration merging. How does it work with interfaces and namespaces?
18. What are ambient declarations (`.d.ts` files)? When would you write one?
19. How do you handle modules in TypeScript? Explain the difference between `import/export` and `namespace`.
20. What is the `satisfies` operator (introduced in TS 4.9)? Give a use case where it’s better than a type annotation.
21. Explain how TypeScript handles structural typing (duck typing). Provide an example where two seemingly different types are assignable.
22. What are template literal types? Write a type that matches any string starting with “get” followed by a capital letter.
23. How can you use `as const` to create readonly literals and narrow inference? Show an example.
24. What are enums? Compare numeric enums, string enums, and const enums. What are the pitfalls of using enums?
25. Explain how to use the `infer` keyword within conditional types. Write a type that extracts the return type of a function.
26. How do you configure the TypeScript compiler? List important `tsconfig.json` options (`target`, `module`, `strict`, `lib`, etc.).
27. What is the difference between `import type` and regular `import`? When should you use each?
28. How can you extend a third‑party library’s types via module augmentation? Give a concrete example with an Express request object.
29. What are decorators in TypeScript? What stage are they in, and how are they used (e.g., in NestJS or Angular)?
30. Explain how to set up TypeScript with React: handling `.tsx` files, typing props, `useState`, `useRef`, and event handlers.