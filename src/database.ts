import { MongoClient, ServerApiVersion } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri: string = process.env.DB_CONNECTION_STRING as string;
const dbName: string = process.env.DB_NAME as string;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let isConnected = false;

export async function connectDB() {
  if (!isConnected) {
    try {
      await client.connect();
      isConnected = true;
      console.log("✅ Connected to MongoDB Atlas");
      return client.db(dbName);
    } catch (err) {
      console.error("❌ Could not connect to MongoDB", err);
      process.exit(1);
    }
  }
  return client.db(dbName);
}
