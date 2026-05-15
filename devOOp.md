1. we have two type of ip address
 * IPv4 - it is a 32 bit ip address
  1. it can go only 0 to 255
  2. each part of the ip can be only 3 digit or in size of 8 bit
 * IPv6 - it is a 128 bit ip address

2. mild hosting - it is only possible in intranet. localhost is an example of mild hosting
3. renting hosting
4. renting compute yourself in data center
5. self hosting
6. serverless hosting
7. cloud hosting

9. virtual machine - it  is a concept . we have a physical machine and we

10. hypervisor - software that creates and runs virtual machines
11. hardware - physical machine

12. bare metal machine - a physical machine without any virtualization layer

13. SSH - it is a crytographic network.
    SSH use two way to authenticate the user
     1. password-based
     2. public key-based

private and public key
# cat ~/ .ssh/authorized_keys
ssh-keygen
name should be like this id_rsa
ssh root@199.199.88.22  

// elastic ip : it is a static ip.




// http is a application layer protocol

newtork setting 
1. it is for where i can access my server from
2. it is for which port i can access my server from

* if i selected the os in AWS as abuntu then i have to use -i abhay.pem abuntu@ip of the machine
*  chmod 700 abhay.pem

software as a service
platform as a service
infrastructure as a service

nginx - it is a web server software. which is used to perform reverse proxy.





* apche
* HA proxy
* trafic proxy


## CI
continuous integration - it is a software development practice where developers merge their code changes into a central repository frequently, usually several times a day. Each merge triggers an automated build and testing process, allowing teams to detect and address issues early in the development cycle.
1. Building the project and 
2. running automated tests

## CD
continuous delivery - as name suggest , deploying your code continuesly to various envirnment like staging, production etc. it is an extension of continuous integration. it automates the deployment process, allowing teams to release new features and updates to users more quickly and reliably.
dev/staging/production
