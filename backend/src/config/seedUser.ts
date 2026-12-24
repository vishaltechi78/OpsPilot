
import "dotenv/config";
import { setServers } from "node:dns";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User";

const seedUser = async (): Promise<void> => {
  try {
    setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(process.env.MONGODB_URI!);

    console.log("Connected to MongoDB Atlas");

    const password = "V7@iecian!";

    // Hash password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      firstName: "Vishal",
      lastName: "Gautam",
      email: "vishalgautam78@gmail.com",
      password: hashedPassword,
      phone: "7054925919",
    });

    console.log("Test user created successfully:");
    console.log({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
  } catch (error) {
    console.error("Failed to create test user:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedUser();
