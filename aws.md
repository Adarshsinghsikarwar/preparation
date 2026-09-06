platform as a service
infrastructure as a service
software as a service
c group in a machine like  

which contains all three of the above services.it is called cloud provider

ALB - 
ECR - storing place for the image 
ECS - 


VPC - Virtual Private Cloud

- in every VPC we have 2 or 4 subnets (public and private)
- public subnet - it is a subnet that has a route to the internet gateway
- private subnet - it is a subnet that does not have a route to the internet gateway
- security group - it is a virtual firewall that controls the traffic to and from the \*instances

- ECR - Elastic Container Registry - it is a fully managed Docker container registry that makes it easy for developers to store, manage, and deploy Docker container images.
- ECS - Elastic Container Service - it is use to manage the images in ECR and run the containers in EC2 instances

- ECS has two
  - task definition : which image to run and how many containers to run
  - service : it is use to run the task definition.

- EC2 
 - name : what is the name of the instance
 - instance ID : unique identifier for the instance
 - instance state : running, stopped, terminated
 - instance type : t2.micro, t2.small, t2.medium, etc.
 - status checks : it is a health check for the instance
 - alarms status : it is a notification for the instance
 - availability zone : it is a data center where the instance is running
 - public IPv4 dns : the public DNS name of the instance
 - public IPv4 : the public IP address of the instance . it can be changed when the instance is stopped and started again
 - elastic IP : it is a static IP address that can be associated with the instance. it does not change when the instance is stopped and started again
 - IPv6 Ips : it is a static IP address that can be associated with the instance. it does not change when the instance is stopped and started again
 - monitoring : it is a service that provides metrics for the instance
 - security groups : it is a virtual firewall that controls the traffic to and from the instance
 - key name : it is a key pair that is used to connect to the instance

 reverse proxy - ngnix 
 

 1. first buy a domain from the squarespace.com . 
 2. then go inside the praticuler domain and click on the DNS settings.
 3. then click on the add record and select the type as A record and enter the public IP of the instance in the value field.


 
