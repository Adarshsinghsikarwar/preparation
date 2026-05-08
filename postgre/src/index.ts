import { Client } from "pg";
import express from "express";

const app = express();
app.use(express.json());

const pgClient = new Client(
  "postgresql://neondb_owner:npg_Dw1RrWBvkHc8@ep-proud-mouse-aq5t6ul2.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require"
);

// const pgClient = new Client({
//   user: "neondb_owner",
//   password: "npg_Dw1RrWBvkHc8",
//   host: "ep-proud-mouse-aq5t6ul2.c-8.us-east-1.aws.neon.tech",
//   port: 5432,
//   database: "neondb",
// });

async function connectToDatabase() {
  try {
    await pgClient.connect();
    const response = await pgClient.query("SELECT * FROM users;");
    console.log("Query result:", response.rows);
    console.log("Connected to PostgreSQL database successfully!");
  } catch (error) {
    console.error("Error connecting to PostgreSQL database:", error);
  }
}

connectToDatabase();

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  //   const insertQuery = `INSERT INTO users (username, email, password) VALUES (${username} , ${email} , ${password});`;
  const insertQuery = `INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id;`;
  const addressInsertQuery = `INSERT INTO addresses (user_id, address) VALUES ($1, $2);`;
  await pgClient.query("BEGIN;");
  try {
    const response = await pgClient.query(insertQuery, [
      username,
      email,
      password,
    ]);
    const userId = response.rows[0].id;
    await new Promise((resolve) => setTimeout(resolve, 100 * 1000)); // Simulate delay
    await pgClient.query(addressInsertQuery, [userId, "123 Main St"]);

    await pgClient.query("COMMIT;");
  } catch (error) {
    await pgClient.query("ROLLBACK;");
    console.error("Error during transaction:", error);
    return res.status(500).json({ message: "Internal server error" });
  }

  res.json({ message: "User signed up successfully" });
});

//  transaction format
// BEGIN;
// INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id;
// INSERT INTO addresses (user_id, address) VALUES ($1, $2);
// COMMIT;
