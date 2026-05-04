# doker engine
  * Doker engine is an open -source containerization platform that allows developers to build, ship, and run applications in containers.

# cli 
  * it is command line interface that intract with the docker engine to build, run, and manage containers.

# docker registry
  * it is a repository for storing and distributing Docker images. It can be public or private.

# docker image
  * it is a lightweight, standalone, and executable package that includes everything needed to run a piece of software, including the code, runtime, libraries, environment variables, and configuration files.

  # docker container
  * it is a runtime instance of a Docker image. It is a lightweight, standalone.

  # docker file
  * it is a text file that contains instructions for building a Docker image. It specifies the base image, the commands to run, and the files to include in the image.

  # layers in docker 
    * base image layer: it is the starting point for building a Docker image. It can be an official image from Docker Hub or a custom image created by the user.
    * installation layer: it includes the commands to install the necessary software and dependencies for the application.
    * resuable layer: it includes the files and configurations that are common across multiple images, such as environment variables, configuration files, and shared libraries.
    * imutable layer: it is the final layer that contains the application code and any additional files needed to run the application. This layer is immutable, meaning it cannot be changed once it is created.
  
  # why layers are important in docker 
    * if you change your dockerfile, layers can get re-used based on where the change was made.

    * if you change the base image, all layers will be re-built.
    * if you change the installation layer, all layers after that will be re-built.
    * if you change the reusable layer, only the imutable layer will be re-built.

  # network and volumes in docker 
     
    * Network and volume are concepts that become important when you have mutiple containers that need to communicate with each other or share data.
      1. Need to persist data across docker restarts or across multiple containers.
      2. Need to allow containers to talk to each other.

 


  ## command 

   1. docker run mongo
   2. docker images
   3. docker rmi mongo --force
   4. docker run -p 20717:27017 mongo
   4. docker start <container_id>
   5. docker ps
   6. docker kill <container_id>`
   8. docker push
   9. docker exec -it <container_id> bash
   10. docker build -t <image_name> 
   11. docker run -p 3000:3000 -e DATABASE_URL=mongodb://mongo:27017/myapp
   <image_name>
   12. docker exec -it <container_id> sh  
   12. docker stop docker-practise-container
   12. docker rm docker-practise-container
   13. docker volume create <volume_name>
   14. docker run -p 3000:3000 -v volume_name:data/db <image_name>
   15. docker volume ls
   16. docker run -p 27017:27017 -v volume_name:/data/db mongo
       docker run -p 3000:3000 user-app
   17. docker network create <network_name>
   18. docker network ls
   19. docker run --name mongodbcontainer --network <network_name> 
   -p 27017:27017  -v volume_name:/data/db <image_name>