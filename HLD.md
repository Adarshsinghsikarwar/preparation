* it is used to make the architecture .

Application of HLD:
* Tech Stack:(Java, Spring Boot, MySQL, React)
* Cost Optimization: (AWS EC2, AWS S3, AWS RDS)
* Scalability: (Load Balancer, Auto Scaling)
* Database Design( SQL vs NOSQL, GRAPHQL , column database)
* Back of the envelope calculation (cost, traffic, storage)
* Migration strategy (data migration, downtime, rollback plan)

LLD:
* coding part - OOPs, design principles, design pattern pattern
* clean code , loosely coupled code, modular code, reusable code

Architectural Patterns: 
 * website
 * mobileApplication
 * software  

distributed system:
* node - it denote a single server.
* data integrity is very hard to maintain in distributed system
* network communication is also a challenge in distributed system
* network communication are rule that both client and server follow to communicate with each other.

* how protocols work in distributed system:
# FTP - file transfer protocol
# SFTP - secure file transfer protocol
# SMTP - simple mail transfer protocol(used for sending email)
# POP3 - post office protocol(used for receiving email)
# IMAP - internet message access protocol (used for receiving email)
*  iso_OSI model(7 layers model)
  * application layer(HTTP, FTP, SMTP , SFTP, HTTPs,WEBRTC , WebSocket) 
  * transport layer(TCP, UDP)
    * TCP - reliable
    * UDP - unreliable
  * network layer(IP)
  * data link layer(ethernet, wifi)
  * physical layer(copper wire, fiber optic, wireless)

DNS : domain name system
* it is used to convert domain name to IP address
* it use mapping to convert domain name to IP  
* http for request and response

* AIM of HLD: Anything that we will do is to make our application scale better

* client server architecture:
* client-tier : it might have mutiple clients
* server-tier : it might have mutiple servers
* client send request to the server by DNS. he send http request and server send http response

* DB tier : it might have mutiple databases 
  * noSQL database : 
    * value pair database : amazon dynamoDB, redis
    * document database : mongoDB, couchDB
    * column database : cassandra, HBase
    * graph database : neo4j, amazon Neptune
  * SQL database : MySQL, postgreSQL, oracle, SQL server

  * Load balancer decide which server will handle which request.

  * now if request come from client it hit load balancer then loader balancer decide which server will handle the request.
  * SPOF - single point of failure
  * load balancer has public IP

  * load balancer call any server with private IP.

  * database scaling:
   * we use master slave architecture
   * we have a master database and multiple slave database
   * master database handle write operation and slave database handle read operation

   * when something is written to master database it will replicate to slave database
   * Stale data
   * for some reason reason if our slave database is failed then we can read from other slave.
   * we have a algorithm to decide which slave become master . it is called election algorithm.
   * what if master database is failed then we make a slave as a master for some temporary time . slave database will be master for some time until master database is back to normal. this process is called failover.

   * for moe user we have to make a cache layer
     webserver -> cache -> database

   * cache eviction algorithm:
     * LRU - least recently used
     * LFU - least frequently used
     * FIFO - first in first out

   * in our appplication we have to make static content it might not change frequently like html,css , javascript . so we use CDN to store static content

   * CDN is a third party service. it act as a proxy server.
   - AMAZON CLOUDFRONT, AKAMAI, CLOUD FLARE

   # Auto Scaling of the server:
    * if we have mutiple server . and a user request to server1 he recognize him but when he request to server2 he doesn't know him. so for this user can do request to server1 this is called sticky session or stateful session.

    * that why we make stateless session. for this we make shared db.

    * server pool : in server pool we have mutiple server some of them are active and some of them are not active. so for stateless session we use auto scaling.


    # multiple data center: 
      * with this we can handle user from different location. if we have data center in US and user is from India then he will get better performance.

    # Message Queue:  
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

      # sharding(DB partioning):
      * we have a db which is nearly to fill up.so we can shard the db. it is called DB
      partioning. 
      * there are two type of sharding:
        * horizontal sharding  
        * vertical sharding 
      * which algorithm we use to shard the db:
       * we do modulo of id  by the number of database .
      * sharding key.  
      * resharding
      * we have an alogrithm is called 
      * if we have done all the thing . how will we perform join in sharding. we have to do join in application level. it is called denormalization.
        
   * why do we use server of make applicaton instead of making it by HTML, css and javascript : the reason is that anyone can tamper with the code . can't scalable


 

