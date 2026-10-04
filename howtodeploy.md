1. make to machine like ec2 . like staging and production
2. git clone https://github.com/100xdevs-cohort-3/week-25-ci-next-app
3. install nodejs with the help of nvm
4. install nginx 
5. add domain name in the godaddy with like this :
  - staging_http
  - staging_ws
  - staging_frotend
  - production_http
  - production_ws
  - production_frontend
6. then install pnpm globally if you are using this one . 
7. then do cd into the project directory and run `pnpm install` to install dependencies.
8. make to different database like staging and production. 
9. then do cd pacakage/prisma and vi .env file and add your database url in the .env file.
10. then do npx prisma migrate dev 
11. then do to the root and run `pnpm build` to build the project.
12. then we can do npm run start at each folder like http, ws, frontend to start the server.
13. then install pm2 globally to run the server in the background.
14. then do nginx configuration for each server like http, ws, frontend and add the domain name in the configuration file.
15. we have done some changes and commit the code to github . then do git pull and . again run `pnpm install` to install the new dependencies.