- it is used to make the architecture .

Application of HLD:

- Tech Stack:(Java, Spring Boot, MySQL, React)
- Cost Optimization: (AWS EC2, AWS S3, AWS RDS)
- Scalability: (Load Balancer, Auto Scaling)
- Database Design( SQL vs NOSQL, GRAPHQL , column database)
- Back of the envelope calculation (cost, traffic, storage)
- Migration strategy (data migration, downtime, rollback plan)

LLD:

- coding part - OOPs, design principles, design pattern pattern
- clean code , loosely coupled code, modular code, reusable code

Architectural Patterns:

- website
- mobileApplication
- software

distributed system:

- node - it denote a single server.
- data integrity is very hard to maintain in distributed system
- data integrity mean : data should be accurate , complete , consistent through it lifecycle
- 
- network communication is also a challenge in distributed system
- network communication are rule that both client and server follow to communicate with each other.

- how protocols work in distributed system:

  > FTP - file transfer protocol
  > SFTP - secure file transfer protocol
  > SMTP - simple mail transfer protocol(used for sending email)
  > POP3 - post office protocol(used for receiving email)
  > IMAP - internet message access protocol (used for receiving email)

- iso_OSI model(7 layers model)
- application layer(HTTP, FTP, SMTP , SFTP, HTTPs,WEBRTC , WebSocket)
- transport layer(TCP, UDP)
  - TCP - reliable
  - UDP - unreliable
- network layer(IP)
- data link layer(ethernet, wifi)
- physical layer(copper wire, fiber optic, wireless)

DNS : domain name system

- it is used to convert domain name to IP address
- it use mapping to convert domain name to IP
- http for request and response

- AIM of HLD: Anything that we will do is to make our application scale better

- client server architecture:
- client-tier : it might have mutiple clients
- server-tier : it might have mutiple servers
- client send request to the server by DNS. he send http request and server send http response

- DB tier : it might have mutiple databases
  - noSQL database :
    - value pair database : amazon dynamoDB, redis
    - document database : mongoDB, couchDB
    - column database : cassandra, HBase
    - graph database : neo4j, amazon Neptune
  - SQL database : MySQL, postgreSQL, oracle, SQL server

  - Load balancer decide which server will handle which request.

  - now if request come from client it hit load balancer then loader balancer decide which server will handle the request.
  - SPOF - single point of failure
  - load balancer has public IP

  - load balancer call any server with private IP.

  - database scaling:
  - we use master slave architecture
  - we have a master database and multiple slave database
  - master database handle write operation and slave database handle read operation

  - when something is written to master database it will replicate to slave database
  - Stale data
  - for some reason reason if our slave database is failed then we can read from other slave.
  - we have a algorithm to decide which slave become master . it is called voting algorithm.
  - what if master database is failed then we make a slave as a master for some temporary time . slave database will be master for some time until master database is back to normal. this process is called failover.

  - for more user we have to make a cache layer
    webserver -> cache -> database

  - cache eviction algorithm:
    - LRU - least recently used
    - LFU - least frequently used
    - FIFO - first in first out
    - Random replacement
    - TTL - time to live

  - in our appplication we have to make static content it might not change frequently like html,css , javascript . so we use CDN to store static content

  - CDN is a third party service. it act as a proxy server.
  * AMAZON CLOUDFRONT, AKAMAI, CLOUD FLARE
    > Auto Scaling of the server:
  - if we have mutiple server . and a user request to server1 he recognize him but when he request to server2 he doesn't know him. so for this user can do request to server1 this is called sticky session or stateful session.

  - that why we make stateless session. for this we make shared db.

  - server pool : in server pool we have mutiple server some of them are active and some of them are not active. so for stateless session we use auto scaling.

    > multiple data center:

          * with this we can handle user from different location. if we have data center in US and user is from India then he will get better performance.

    > Message Queue:

          * we have two thing:
             * producer : it produce message and send to message queue
             * consumer : it consume message from message queue

             producer - > message Dequeue -> consumer
           * this is called PUB-SUB architecture
           * we have two type of message queue:
             * RabbitMQ
             * Apache Kafka
           * this also become asynchronous communication. it is used to decouple the system. it is also used to handle high traffic.
          * we have worker thread to consume message

    > sharding(DB partioning):

          * we have a db which is nearly to fill up.so we can shard the db. it is called DB
          partioning.
          * there are two type of sharding:
            * horizontal sharding
            * vertical sharding
          * which algorithm we use to shard the db:
           * we do modulo of id  by the number of database .
          * sharding key.
          * resharding
          * we have an alogrithm is called partitioning alogorithm.
          * if we have done all the thing . how will we perform join in sharding. we have to do join in application level. it is called denormalization.

    > CAP theorem:

- it based on distributed system. why do we need distributed system. because initially we had s single server but it was not able to handle the big traffic.

- CAP - Consistency, Availability, Partition tolerance

- contitency : client gets the same data from at the same time no matter which server he is connected to. it is also called strong consistency.
- availability : client sends a req, he should get a response. it is also called weak consistency.
- partition tolerance : our application should always be up always operate even if there is a network failure. it is also called eventual consistency.

- according to CAP theorem we can only have two out of three.
- partition tolerance is mandatory in distributed system. so we have to choose between consistency and availability.

- consistency vs availability:
  consistency : Reponse(Up to date mandatory)
  availability : Response(Up to date optional), but (always get clear response is mandatory)

- availability numbers:
  - user have a contract with service about availability.
  - 99% - 3.65 days downtime per year
  - 99.9% - 8.76 hours downtime per year
  - 99.99% - 52.56 minutes downtime per year
  - 99.999% - 5.26 minutes downtime per year

- back of the envelope calculation:
  - if i have a application . I need to check the QPS (query per second) and storage unit

- monolithic architecture:
  - in this architecture we have a single code base for the entire application. it is easy to develop and deploy. but it is not scalable. if we want to scale the application we have to scale the entire application.

  advantages:
  - easy to develop and deploy
  - easy to test
    disadvantages:
  - not scalable
  - heavy to maintain
  - debugging is also hard

- microservices architecture:
  - in this architecture we have multiple code base for the entire application. it is easy to scale the application. if we want to scale the application we can scale only the required service.

  advantages:
  - scalable
  - easy to maintain
  - debugging is also easy
    disadvantages:
  - complex to develop and deploy
  - complex to test
  - transaction management is also hard
  - multiple microservices join .

- different phases of a microservices

1.  decomposition : (monolithic to microservices)
2.  database : (monolithic to microservices)

    - we have two approach for database:
      - database per service : each service has its own database. it is also called decentralized data management. it is also called polyglot persistence.
      - shared database : all services share the same database. it is also called centralized data management. it is also called monolithic persistence.

3.  communication : (API / event driven system)
4.  deployment : (containerization, orchestration)
5.  observability : (How will we monitor our application)

decomposition:

- if you have a monolithic -> how will you break it to a microservices architecture
- design pattern of decomposition:
  - decomposition by business logic
  - decomposition by sub domain
  - strangler pattern
- why do we use server of make applicaton instead of making it by HTML, css and javascript : the reason is that anyone can tamper with the code . can't scalable

  > DB Sharding -:

- we use hash function or modulo to store the data in different database. it is called sharding key. it is also called partition key. it is also called hash key.

- limiting factor of sharding :
- if we increase the number of database then we have to change the sharding key. it is called resharding. it may cause downtime.
- db migration.

- consistent hashing :
- we have a ring then we have a hash value of the db IP address.then put this hash value on the ring .
- now we have a hash value of the data then we put this hash value on the ring. then we move clockwise on the ring until we find a db. then we store the data in that db.
- limitations of consistent hashing:
  - uneven distribution of keys
  - high deviation
  - db migration.
  - celebrity problem(hotspot problem)
- virtual node is replica of original node(database).
- low deviation
- even distribution of keys

  > Application of Load Balancer:

- scalability : Auto scaling of the server
- availability
- security : DDoS attack, SSL termination, Web Application Firewall (WAF)
- responsiveness : health check, session persistence, content-based routing
- TTFB - time to first byte . it is the time taken by the server to send the first byte of the response to the client. it is also called latency.  

- Algorithm of load balancer:
  - static algorithm:
    - round robin
      limitation : doesn't consider the load on the server
    - wieghted round robin
    - it assign weight to each server based on its capacity. it is better than round robin.
    limitation : doesn't consider the load on the server
    - IP hash
    limimation : each user will always hit the same server. it is not good for load balancing.

- Dynamic algorithm:
  - Least response time : it send request to the server which has least response time. it is better than static algorithm.
   > first find the response time of each server
   > then no of active connection of each server
     no of active connection * response time of each server is minimum then send request to that server.
  - least connection time : it send request to the server which has least connection time. it is better than least response time.
  - wieghted least connection time : it assign weight to each server based on its capacity. it is better than least connection time.
   > no of connection 
   > wieght per server
   > no of connection / wieght per server

  - resource method : it send request to the server which has least resource usage. it is better than wieghted least connection time.
   > each server has a agent . 
   > to check if server is up .
   > at a particular moment what is the capacity or load in that  server. 
   > capacity/ load
     1. no of active connection
     2. response time
     3. latency
     4. health check

  # load Balancer
  1. Application level load balancer(ALB) : it will distribute on the basis of HTTP and HTTPS request. it is also called layer 7 load balancer.
  2. Network level load balancer(NLB) : it will distribute on the basis of TCP and UDP and IP address. it is also called layer 3 load balancer.
  3. tranport level load balancer(TLB) : it will distribute on the basis of size of packets. it is also called layer 4 load balancer.
  4. global load balancer(GLB) : it will distribute on the basis of geographical location of the user. it is also called layer 8 load balancer.
  5. DNS load balancer : it will distribute on the basis of DNS request. it is also called layer 9 load balancer.

  types of load balancer:
  1. hardware load balancer : it is a physical device. it is also called appliance load balancer. it is expensive and not scalable.
  2. software load balancer(cloud based LB) : it is a software. it is also called virtual load balancer. it is cheap and scalable . example : AWS ELB, Nginx, HAProxy, Traefik, Envoy, Istio


  # Rate limiting:
  > problems :
   1. client can send too many request within a timeframe. 
   2. DDOS attack, DOS attack, brute force attack
   3. server cost expensive. each request is expensive

   three types of rate limiting:
   1. client side rate limiting
   2. server side rate limiting
   3. middle ware rate limiting (API gateway is a middleware)

   # client side rate limiting : 
    - it is very simple to implement. 
    - it is not secure. client can bypass the rate limiting.
   
   # Application use case of rate limiting:
    1. server side language(java , C++ , javascript , python) : if you have fast server side language then you can implement rate limiting in server side language. it is secure and easy to implement.
    2. generally 3rd party rate limiting provider use it in their API gateway.

  # rate limiting on what : 
   1. IP address : it is very simple to implement. it is not secure. client can bypass the rate limiting.
   2. API key : it is secure. client can't bypass the rate limiting.
   3. user id : it is secure. client can't bypass the rate limiting.
   4. three way to handle rate limiting:
    1. send status code 429 : too many request. it is not user friendly.
    2. drop the request : it is not user friendly.
    3. put the request in the message queue 

  # algorithms of rate limiting: 
    1. token bucket algorithm : 
    2. leaky bucket algorithm :
    3. fixed window algorithm :
    4. sliding window algorithm :
    5. sliding window counter algorithm :


  # token bucket algorithm
   1. Token builder will push tokens in fixed interval of time.
   2. if bucket size is full all the new tokens will be overthrown (it is called overflow).
   3. whenever a req comes it takes a token from bucket if available and go to the server. if not available then it will be rejected.
   4. if bucket is empty then req is dropped . 
   use : amazon 

   PROS : 
    1. simple to implement 
    2. can handle burst traffic for small duration of time.
   CONS:
    1. To decide the bucket capacity and inflow . 

  # Leaky Bucket algorithm 
   1. Bucket capacity is 5 .
   2. outflow 2req/sec.

   pros : 1.simple to implement 
          2.Even through burst traffic is there. 
          3. our server will not crash. 

   cons : 1.if DDOS /Dos happens , our server misses
         2. valuable request(main req --> Starve)
  
   Application : 100APIs --> API wise . 
  
  # Fixed Window Counter

   1.in fixed interval (say a sec , or a minute) , only a specific no , of req can come . 
   2. fixed counter = 3 


   pros : 
    

   cons : 
    1. if burst traffic comes at edges of window
    2. it may lead to server crash , high latency . 
    
  # Sliding window Log algorithm 

   1. best Algorithm for Rate limiting strict 
   2. whenever a req comes , it will first remove 
   all the outdated req from the file . 
   3. then it will log the new req and check , 
   if the counter limit reached , drop the req else 
   send it to server . 

  # sliding window 2 Algorithm
   1. Hybrid approach --> 7req/minute
   2. rolling window 
   3. formula : no .of req in curr interval + no.of req in prev interval * 70%

   
  # create our own Rate limiter .
   
   1. which algo to implement
   --> fixed window counter
   a. excepted counter = 3;
   b. current counter = 3

    DB ? SQL / NOSQL
    DB ; it is slow 
    
    cached : In memory cached : redis

    ![alt text](image.png)

  # design a url shortener : 
  
  # notification service :

  # messaging Queue:
   1. Producer : it produce message and send to message queue
   2. Queue : it store the message and send to consumer
   3. Consumer : it consume message from message queue 
   4. benifits of producer and consumers : 
    a. producer and consumer can work on there own pace . 

  # kafka is message queue and stream processing platform .
   1. how kafka will solve above problem ?
   2. kafka has very high throughput and low latency .
