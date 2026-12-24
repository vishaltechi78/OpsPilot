import "dotenv/config";
import { setServers } from "node:dns";
import app from "./app";
import connectDB from "./config/database";

const PORT = process.env.PORT || 5000;

// Use public DNS servers for MongoDB SRV resolution
setServers(["8.8.8.8", "1.1.1.1"]);

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`OpsPilot server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start OpsPilot server:", error);
    process.exit(1);
  }
};

startServer();