platform as a service
infrastructure as a service
software as a service 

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
