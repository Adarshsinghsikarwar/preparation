1. EC2 : we are creating a bluePrint of the EC2 . so we can use this one . without any security group and key pair. 
2. images(amis) : make a copy of the image and use it for the launch configuration.
3. Launch templates
  user data : 
   - echo $PATH
   - cd ~/ASG
   - npm install -g pm2
   - cd ASG
   - git pull
   - bun install
   - export PATH=$PATH:/home/ec2-user/.nvm/versions/node/v18.16.0/bin
   - pm2 start bun.ts /home/ubuntu/.nvm/versions/node/v18.16.0/bin/bun

   # In which we have to add the security groups also . and secuirty group should be created before the launch template.
4. Load balancers
5. Target groups : before creating load-balancer . we have create target groups
 - first we have give the name for the target group;
 - then add port for the server

6. Auto Scaling groups


features of Auto Scaling in AWS:
1. Automatic Scaling
2. Health Checks
3. Scaling Policies
4. Launch Configurations/Templates
5. Desired , minimum and maximum instance Count
6. Elastic Load Balancing Integration


Certificate management in AWS:


ECS and ECR : 
1. container Orchestration
2. Cluster Management
3. Task definitions
4. Service  Management
5. Intergration with Other AWS services
6. Fargate
7. Scaling 



- create a ECR repositry then then build a docker image local then follow the given command and push it to the ECR.
- before this we have to create a IAM user with some permission like this  AmazonEC2ContainerRegistryFullAccess
-run a command in local and configure the AWS CLI.
- then run the following command:
- aws configure

# ECS:
- create a cluster 
- create a task definition
 - name of the task definition
 - container name
 - image url
 - port mapping