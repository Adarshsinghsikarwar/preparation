import {PrismaClient} from "@prisma/client"

const client = new PrismaClient()

async function createUser(){
     await client.user.create({
        data:{
            email:"john@example.com"
        }
     })
}