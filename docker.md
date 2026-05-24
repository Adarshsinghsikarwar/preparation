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
   1. docker pull node
   1. docker run -it --rm node - it means interactive and remove the container after it is stopped
   1. docker image prune - it will remove all the unused images from the system
   1. -it - it  is use to run a some command in the container like docker run -it node ls . 
   1. docker run -it --rm node ls .
   1. docker run --detach -it node : it help to get hash 
   1. docker attach <container_id>
   1. docker rm <container_id>
   1. cat /etc/issue : it will show the os details of the container

   1. tag in docker - it is a label that is use to identify a specific version.

   1. docker inspect node : it will show the details of the image like the layers, the size, the created date, etc.
   1. docker pause <container_id> : it will pause the container and all the processes running inside it.
   1. docker unpause <container_id>
   1. docker logs <container_id> : it will show the logs of the container.
   1. docker exec -it <container_id> : exec will not create a new container if it was existing and it will run the command in the existing container.
   1. docker run -it --init <container_id> - 
   1. docker run -it --init --publish 3000:5000 <container_id> 
   1. docker system prune -a 
   1. docker run -it --init -p 3000:5000 -v "$(pwd):/app" <container_id> - it will mount the current directory to the /app directory in the container and it will allow us to see the changes in the code without rebuilding the image.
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



   after command 


   docker version
   docker info
   docker image ls
   docker build -t <image_name>:tagname .
   docker image inspect nginx
   docker history node
   docker search redis
   docker run --name mynode -it node
   docker rename oldname newname
   docker stats
   docker cp file.txt container:/app
   docker update --memory 512m container_id