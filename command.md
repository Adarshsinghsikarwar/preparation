1.  ping localhost - it help us to check the ip of our machine
2.  localhost - it is also a domain name.
3.  # = root user (superuser)
4.  $ = normal user
5.  /c/react-3/chatApp - it is the path of the file
6.  ls
7.  cat index.js
8.  ifconfig
9.  ipconfig
10. dns propagation 
10. npx serve - it is a command to run the server
11. sudo /etc/hosts - it is a command to edit the hosts file
12. sudo vi /etc/hosts - it is a command to edit the hosts file using vi editors

13. ssh root@ip of the machine - it is a command to connect to the remote machine using ssh
14. ssh -i abhay.pem ubuntu@ip of the machine - it is a command to connect to the remote machine using ssh with the pem file
15. pwd - it is a command to check the current directory
16. cat ~/ .ssh/authorized_keys - it is a command
17. .ssh ls
18. whoami
19. ls ~/.ssh
20. ls -al - it is a command to check the ssh directory
21. chmod 700 abhay.pem - it is a command to change the permission of the file
22.
23. curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
24. source ~/.bashrc - for installing node version manager
25.     nvm install -lts - it is a command to install the latest version of node

this will install the nginx . you don't need to do the port 3000 or 8080 because nginx will take care of that. you just need to tell nginx to which port your application is running and it will forward the request to that port. 20. sudo apt update - it is a command to update the package list 21. sudo apt install nginx - it is a command to install nginx 22. sudo ngnix -s reload - it is a command to reload the nginx configuration

step 1 :
go to domain square and add the domain name for your server ip address.
step 2 :
click on the domain name and go to the dns and add the a record .
in record add host name then type A and ip address of the ec2 machine.

step to perform reverse proxy using nginx

1. install nginx
2. add domain name for your server ip address.
3. sudo vi /etc/nginx/nginx.conf - it is a command to edit the nginx configuration file
4. sudo nginx -s reload - it is a command to reload the nginx configuration 

events { # Event directives...
}

http {
server {
listen 80;
server_name clothesapp.100devs.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    }
    server {
        listen 80;
        server_name shoesapp.100devs.com;


    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    }

}

22. lsof -i :3000 - it is a command to check which process is using the port 3000
23. kill -9 pid - it is a command to kill the process using the port
24. sudo npm i -g pm2 - it is a command to install pm2 globally
25. pm2 status - it is a command to check the status of the application using pm2
26. pm2 start index.js - it is a command to start the application using pm2
27. pm2 logs - it is a command to check the logs of the application using pm2
28. pm2 stop index.js - it is a command to stop the application using pm2
29. pm2 restart index.js - it is a command to restart the application using pm2
30. pm2 examples - it is a command to check the examples of pm2
31. curl localhost:3000 - it is a command to check if the application is running on port 3000




1. let a GCP acc and do this there
2. replace nginx with traffic /HAproxy/Apche/
3. try deploying a react app.
4. Get a domain (namecheap)
5. try ASGs(auto scaling groups in AWS.)
6. try to do cert management yourself . 
7. Create a CI/CD pipeline to auto deploy to your server from GH
8. forever or pm2(process management).
