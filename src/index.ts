import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { connectDB } from "./database.js";

dotenv.config();

const app = express();
const port: number = Number(process.env.PORT) || 3000;


app.use(express.json());

async function startServer() {
  // 1️⃣ Connect to MongoDB first
  await connectDB();


  app.get("/", (req: Request, res: Response) => {
    res.send("Hello world!");
  });

  app.get("/user", (req: Request, res: Response) => {
    const user = { id: 1, name: "Alice", email: "alice@test.com" };
    res.send(user);
  });

  
  app.post("/user", (req: Request, res: Response) => {
    const user = { id: 1, name: "Alice", email: "alice@test.com" };
    res.status(201).send(user);
  });

 
  app.get("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).send("Not a number");
    }
    res.send({ id });
  });

  app.listen(port, "0.0.0.0", () => {
    console.log(`🚀 Server listening on http://localhost:${port}`);
  });
}

// Start everything
startServer();
