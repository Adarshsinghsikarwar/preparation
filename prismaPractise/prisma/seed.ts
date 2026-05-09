import { PrismaClient } from "@prisma/client"

const client = new PrismaClient()

async function seed() {
  await client.user.create({
    data: {
      email: "john@example.com",
      name: "John Doe",
      city: "New York"
    }
  })
}

seed()