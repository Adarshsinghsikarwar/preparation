- cloud is remote place where a lot powerful machine are available for use.
- cloud computing is an infrastructure service for the whole world while allowing easy computation.
- cloud computing is a technology model that allows users to access, store & manage various computing resources on the internet.
- it is an on-demand service.
- Resource policy

- Regions - this is some geographic place
- availibility zone - it is actual data center . why your data is going to be store.

# feauture of aws EC-2
- provide virtual computing resource.
- computer are available are of diff - diff config
- they provide secure access to the machine.
- pre configure AMI  avaialable.

# EC-2 pricing Options
- on demand 
- reserved 

# IAM (identity and access  management)
 1. feature of IAM
  - free service
  - evetual consitent.
  - provide temporary access to users.
  - mutli factor authentication.
  - networking control.
  - inline policy- this is a policy which is directly attached to the user.
- these permission are allocated using JSON document called policy.
- share diff permission to users in your organization.
- when we create a new aws account. it is  a root account . not everyone in your org should be having access to it. 
- manage users in your org by providing the relevant persmission
- IAM allows you to manage users & thier level of access to the aws console .
- set user permission & roles.

2. two authentication method in IAM
- password policy 
 * rule for access password for the IAM user & yourself.
-  MFA (multi factor authentication)
 * password + token (physical or virtual)   
 

# VPC (virtual private cloud)

 * IP address - in aws there are a few diff options of ip address available.
  1. IPv4 public ip address
  2. IPv4 private ip address
  3. IPv6 public ip address
  4. IPv6 private ip address
  5. elastic ip address - we can add fixed ipv4 address to our ec2 instance.        

- using VPC you can prepare a private network no deploy your resources(ec2 , s3 , database). it is called logically isolated virtual network in aws cloud.
 * subnet - subnet helps us to create partition in our vpc(Range of ip address).
   * public subnet - this is a subnet which has access to the internet.
   * private subnet - this is a subnet which does not have access to the internet.
 * internet gateway - it allows resources inside public subnet to access internet & allow incoming traffic to the resources subnet.
 * nat gateway (Network Address Translation) - it allows resources inside private subnet to access internet but it does not allow incoming traffic to the resources in private subnet.
 * route table - it is a set of rules which is used to determine where the network traffic from your subnet or gateway is directed.

 # security group - 
  - A firewall that controls the incoming & outgoing traffic to your ec2 instance.
  - only add allow rules.
  - rules include ip address & port number. for incoming outgoing traffic.  

 # netowork acle (NACL)
  - a firewall which controls traffic to & from subnet level.
  - it has allow & deny rules.
  - include ip address & port number for incoming & outgoing traffic.

 # different between NaCL & security group
 - NACL an subnet of a vpc.
 - security group operate on the instance level.
 - NACL has allow & deny rules while security group has only allow rules.
 - NACL is stateless while security group is stateful. (stateful means if you allow incoming traffic then it automatically allows outgoing traffic while in stateless you have to create rules for both incoming & outgoing traffic).
 - we process rules in NACL in order while security group process all rules before allowing traffic. 
 - NACL automatically applied to all the instances in the subnet while security group is applied to specific instance.

# VPC flow log
- capture information about traffic going in your  network 
- monitor subnet to internet , subnet to subnet , internet to subnet traffic.

# VPC peering connection 

- Using peering connection we can connect 2 VPC 's privately using AWS's network. this helps to route traffc between these privately 
- using this peering . the VPC 's well behave as if they are in the same network.

- VPC peering connection are not transitive.


# step in vpc
1. create a vpc
2. create subnets (public & private)
3. create internet gateway & attach it to vpc
4. create route table & associate it with public subnet.
5. create nat gateway in public subnet.
6. create route table & associate it with private subnet.
7. create security group & add rules to allow traffic to ec2 instance.
8. vpc peering connection (if needed). 
 

# Amazon S3 (simple storage service)

- S3 stand for (simple storage service).
- kind of object storage service provided by aws.
- it is very crucial part of aws infra . which provide a scalable & reliable object storage.

# key features of s3
- backup & store data.
- store files of any type & any size.
- backup entire disk and system for disaster recovery.
- disaster recovery.
- S3 automatically replicate data across aws region to ensure data reliability.
- provide 99.999999999% durability for objects stored in s3.
- host application and media files.
- host a html , css , js based static site.
- store & deliver media files such as images, videos , audio files.

* archival srorage
 - s3 glacier -
    - A low cost storage class for archiving data that is not frequently accessed.

# terminology of s3
- s3 bucket - these act as container for storing object (files)
  - each bucket name must be globally unique across aws account & region.
  - it is a region specific, they are created in specific aws region.

  # rule for bucket name
  - no uppercase & no underscore.
  - length [3-63] characters.
  - no resemblance of ip.
  - start char  must be lowercase letter or number.
  - hyphern is allowed.

- s3 object - 
  - object are the files stored in s3 bucket.
  - the unique identifier of an object within a bucket is it's full path .
  
- metadata 
  - automatically generated by s3.
  - it includes info like creation date , time etc.

- versioning
  - it is a feature of s3 which allows us to keep multiple version of an object

- permission

- replication.

- class of storage

- lifecycle management


# serverless

- we don't need to manage servers anymore.
- what if we can focus more on writing logic rahter than maintaining servers which are running those logics.
- serverless is as function as a service (FAAS).

* AWS Lambda 
 - helps use o write some code logic function directly . 
 - We don't need to manage and run server.
 - run on demand. pay per req.
 - short execution .
 - it has a very intergration with other aws services.
 - it support multiple programming language (python , nodejs , java , c# etc).
 - aws lambda invoke.

# Scalibility in AWS.
- scalibility is the ability of a system to handle increased load by adding resources.

# Maintainability in AWS
- maintainability is the ease with which a system can be modified to fix bugs, improve performance or add new features.
- 

# availability in AWS
- availability is the percentage of time a system is operational and accessible when needed.
- monitoring 
- disaster recovery
- example - payment application.

# layer 4 load balancer
- it work on transport layer (TCP/UDP).
- it does'nt care about the content of the reuest. it just forward the request to the backend server based on the ip address & port number.
- it faster than layer 7 load balancer.
- example - vpn 

# layer 7 load balancer
- it work on application layer (HTTP/HTTPS).
- it can make routing decision based on the content of the request. it can route the request to different backend server based on the url , header , cookie etc.
- it is slower than layer 4 load balancer.