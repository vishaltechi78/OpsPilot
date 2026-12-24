
import "dotenv/config";
import { setServers } from "node:dns";
import mongoose from "mongoose";
import User from "../models/User";

const initDatabase = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined");
    }

    // Configure DNS for MongoDB Atlas SRV resolution
    setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(mongoURI);

    console.log("Connected to MongoDB Atlas");
    console.log("Connected database:", mongoose.connection.name);
    console.log("Connected cluster:", mongoose.connection.host);

    const collectionExists = await mongoose.connection.db
      ?.listCollections({ name: "users" })
      .hasNext();

    if (!collectionExists) {
      await User.createCollection();
      console.log("Users collection created");
    } else {
      console.log("Users collection already exists");
    }

    await User.createIndexes();

    console.log("User indexes created successfully");
  } catch (error) {
    console.error("Database initialization failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

initDatabase();
