
import "dotenv/config";
import { setServers } from "node:dns";
import mongoose from "mongoose";
import models from "./modelRegistry";

const initDatabase = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined");
    }

    setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(mongoURI);

    console.log("Connected to MongoDB Atlas");
    console.log("Connected database:", mongoose.connection.name);
    console.log("Connected cluster:", mongoose.connection.host);

    // Initialize collections and indexes.
    for (const model of models) {
      await model.createCollection();
      console.log(`Collection initialized: ${model.collection.name}`);

      await model.createIndexes();
      console.log(`Indexes created: ${model.modelName}`);
    }

    console.log("Database initialization completed successfully");
  } catch (error) {
    console.error("Database initialization failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed");
  }
};

initDatabase();
