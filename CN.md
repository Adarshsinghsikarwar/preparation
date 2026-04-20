1. Protocols
   # Protocols are a set of rules and regulations setup to communicate and share information over a network.
   * example : HTTP, UDP, TCP/IP, SMTP, etc.
2. Packets
   # In order to share data , we can't send big chunk of data, over the network. so we divide the data in smaller chunks , these small chunks are called as packets.

3. Address
   # Sending messages over the network requires the destination detail. This detail uniquely identify the end system. This is called as address.

4. Ports 
   # Any machine could be running many network apps. In order to distinguish these apps, we use ports.
   * every process has 16bit port number.
   0-1023 : well known ports (HTTP - 80, HTTPS - 443, FTP - 21, etc.)
   1024-49151 : registered ports
   49152-65535 : dynamic or private ports
   

7. network Protocols stack
             |
             |
  ___________________________________  
 |                                   |
 OSI Model                          TCP/IP Model
 (7 layers)                          (5 layers)
 Application Layer                    Application Layer
 Presentation Layer                   
 Session Layer                                       
 Transport Layer                       Transport Layer
 Network Layer                         Network Access Layer                         
 Data Link Layer                       Data Link Layer
 Physical Layer                        Physical Layer

8. OSI Model
   # OSI model is set of rules to communicate with different network devices.
   * Application Layer - email client, web browser, etc.
   * Presentation Layer - data formatting , encryption/decryption, compression of Image on whatapp, etc.
   * session Layer - create the session , manage and close the session. example : video call, voice call, etc.
   * Transport Layer - End to end communication, divide big chunks of data inot the small manageable packets. example : File download → agar part missing hai → yahi dubara mangta hai
   * network Layer - how routing of packets happen. logical addressing (IP address) and physical addressing (MAC address) is done in this layer.
   * Data Link Layer - Error detection and correction, flow control, convert the data into frames, etc. example : Same WiFi pe 2 devices baat kar rahe → Data Link layer ka kaam
   * Physical Layer - Raw bits (0s & 1s) ko signals me convert karta hai, Electrical / optical / radio signals handle karta hai

9. Acess Network
   * These are media using which end system connect to the internet.
   # Network interface Adapter - It enables a computer to attach to a network. As there are different type of network , it acts as single suit to connect to any network.

   * DSL(Digital Subscriber Line) - 
   # DSL was the existing telephone ground work lines from internet connection . Generally DSL is provided by same company which supply telephone service.
    1. ADSL - Download speed > Upload speed
    2. SDSL - Download speed = Upload speed
    3. VDSL - Download speed < Upload speed

   * ISP(Internet Service Provider) -
   # It is a just company that provide end user internet access.
     example : Jio, Airtel, Vodafone, etc.
     1. Internet Access Provide karna
     2. IP Address dena
     3. Data Routing
     4. Bandwidth Provide karna
     5. DNS Service

     types of ISP -:
     1. DSL ISP
     2. Fiber ISP
     3. Cable ISP
     4. Wireless ISP


10. HTTP (Hypertext Transfer Protocol)
   * Objective :  web pages are the main object that contain other objects. same other object lacan be mp3 file, every object has a url.
   * it is a stateless protocol.
   * it is also connectionless protocol.

   * URL : (Uniform resource locator)
    * Protocol : http, https, ftp, etc.
    * Hostname : www.google.com, www.facebook.com, etc.
    * locationOfFile : /search, /home, etc.
    * arguments : ?q=abc, etc.
   * Absolute URL
   * Relative URL 

11. Application Layer 
   * Role 
    * writing / providing data to the network
    * reading the data from users
    * contains application that helps users to interact on the network
    * error handling & recovery can also be done in this layer
    * where it exists : end systems.

12. client-server architecture - client -- tcp/ip network -- server

13. Peer to Peer Architecture - peer -- tcp/ip network -- peer

14. Hybrid Architecture - peer -- tcp/ip network -- server

15. Cookies 
   * These are mainly concerned towards privacy.
   * Http is a stateless protocol, & a lot of time user session is required.
   * How cookies work :
    1. cookies are unique idenifiers String . these are set by the server through http header as soon as a cookies is stored , it is sent along with subsequent http request to the same server.
    2. This allows server to know who is contacly it and what is the state of the user.
    3. set-cookie headers : 
      * when a server wants to set a cookie. it includes "set-cookie : value" is the response header.

16. In transport layer, there are 2 main protocols -:
   * TCP (Transmission Control Protocol) 
   * UDP (User Datagram Protocol)

   * There are two of http connection -:
   1. persistent http connection
   2. non-persistent http connection

17. Http request and response
   * http request -:
    1. ascii text
    2. hostname
    3. header fields
    4. user agent
    
18. Email-SMTP (Simple Mail Transfer Protocol)
   * for executing the functionality of email, SMTP is used one more protocol named POP3
   is used in combination with SMTP. one is used to send emails that are stored in the user's base & other is used to retrieve emails sent to a user.

   * SMTP also used TCP protocol from transport layer.
   * Connection for SMTP is setup or port 25.
   * mail client give the actually UI for and user to send and receive emails viz gmail etc.

19. how SMTP works
   * when an email is send. it is sent to the sender SMTP Secure using SMTP protocol
   * also the SMTP server is configured in the email client.
   * SMTp server place the email an a message queue.
   * These SMTP server and initiate a communication with the receiver SMTP server and conduct an essential SMTP handshake.
   * then finally send the email to the recipient  SMTP server.
   * the email is downloaded from receiver SMTP server and then the client search the email

20. SMTP -> Post Protocol
  * POP3/IMAP
21. TCP (Transmission Control Protocol)
   * It is a connection oriented protocol. it provides reliable data transfer between two end systems.
   * TCP is used for applications that require high reliability and transmission time is less concern. example : web, email, file transfer, etc.
   * data would not be lost . order will be preserved. Duplicate data will be avoided.
   * before sending the request . it make a connection tp th server.
   * TCP connection setup is done through 3 way handshake. 
    1. client send a SYN message to the server.
    2. server respond with SYN-ACK message.
    3. client send an ACK message to the server.
   
   * congestion control
      

22. UDP (User Datagram Protocol)
   * It is a connectionless protocol. it provides unreliable data transfer between two end systems.
23. IPv4 (Internet Protocol version 4)
   * It is a connectionless protocol. it provides unreliable data transfer between two end systems.
   * It is used for applications that require high reliability and transmission time is less concern. example : web, email, file transfer, etc.


24. TCP (3-way handshake, congestion control)
  Congestion control is a technique used by TCP to adjust the data sending rate to avoid network overload. 

25. UDP 
26. HTTP/1.1 vs HTTP/2 vs HTTP/3
   
27. HTTPS and TLS (transport layer security)
    1. TLS (Transport Layer Security) is a protocol that:
    2. Encrypts data
    3. Ensures data is not tampered with
    4. Verifies identity of server

    type of encryption :
    1. Symmetric encryption - same key is used for encryption and decryption.
    2. Asymmetric encryption - different keys are used for encryption and decryption (public key and private key).

    what is digital certificate 
    * A file that prove
     1. server identity
     2. public key of the server


28. DNS Resolution(Domain name system)
    * Process of converting a domain name → IP address
    * Browser → DNS Resolver → Internet → IP Address → Server

    * Browser Cache Check - “Do I already know this IP?”
    * OS Cache Check - “Do I already know this IP?”
    * Resolver (ISP DNS) Check - If not found: Request goes to DNS Resolver
    * Root Server - “Where is the .com TLD Server?”
    * TLD Server - “Where is the google.com Authoritative Name Server?”
    * Authoritative Name Server - “Here is the IP address for google.com”
    * Response Back - Resolver → OS → Browser


   
29. Load Balancing (Layer 4 vs Layer 7)
30. Reverse Proxy
   1. A Reverse Proxy is a server that sits in front of backend servers and handles client requests on their behalf.
   2. User → Reverse Proxy → Backend Server
   3. In a forward proxy: Client hides behind proxy
   4. In a reverse proxy: Server hides behind proxy
   5.  🧭 Request Routing : It decides which backend server should handle the request.
   6.  ⚖️ Load Balancing : Yes—reverse proxy can act as a load balancer
   7. Tools like NGINX and HAProxy do both: Reverse Proxy ✅ , Load Balancer ✅
   8. 🔐 Security Layer : Hides backend servers (IP not exposed)
   9. 4. 🚀 Caching
   10. SSL Termination : Handles TLS encryption/decryption
31. Latency vs Throughput
 Latency = How fast one request is handled
 Throughput = How many requests are handled per unit time
32. CDN
  * a globally distributed network of servers that deliver content to users from the nearest location instead of the original server.
33. Caching Layers
   * multiple levels of cache placed at different points in a system to reduce latency and load
   1. Browser Cache (Client-side)
   2. CDN Cache (Edge Cache)
   3. Reverse Proxy Cache (e.g., NGINX)
   4. Application Cache (In-memory cache like Redis)
   5. Database Cache (e.g., Memcached)
34. Complete Request Flow (DNS → TCP → TLS → HTTP → Response)