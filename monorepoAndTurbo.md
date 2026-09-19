1.build system
2. build system orchestrator


full stack deployment

1. intialize you project with pnpm 
2. then add prisma in packages. and intialize with npm init -y 
3. add npx tsc --init and remove the "outDir" and "rootDir" from tsconfig.json add the 
  {
    "extends" : "@repo/tsconfig/base.json"
  }
4. in prisma run these command
 - pnpm add prisma
 - npx prisma init
 - npx prisma migrate dev 
 - npx prisma generate

5. In api folder in the apps
 - do npm init -y
 - pnpm add express
 - add npx tsc --init and remove the "outDir" and "rootDir" from tsconfig.json add the 
  {
    "extends" : "@repo/tsconfig/base.json"
    "compilerOptions": {
     {
        "outDir": "./dist",
        "rootDir": "./src"
      }
    }
  }

6. rememeber two thing 
 - add in devDependencies .
 - exports : {
    
 }
 