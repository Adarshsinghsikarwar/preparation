1. PWA just clone your browser window inlcuding all the functionality , data and UI into your local device memory. 

2. PWA working : 
  > it has only 3 main things , which convert any website into a PWA.
    
    1. manifest.json file 
    2. service worker file
    3. caching APIs(data which holds your app info)

 > manifest.json file : 
   > registerType : "autoUpdate" | "prompt"
   > it is a JSON file which contains all the metadata of your app like name, description, icons, theme color, background color, start URL and display type.

 > service worker file : 
   > it is a JavaScript file which runs in the background and handles all the network requests, caching and push notifications , middleware. It acts as a proxy between the browser and the network.

   PWA : clone Browser window , service worker , app , data fetch from cache , service worker , browser , internet , browser , service worker , PWA;