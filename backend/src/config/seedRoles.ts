
import "dotenv/config";
import { setServers } from "node:dns";
import mongoose from "mongoose";
import Role from "../models/Role";

const systemRoles = [
  {
    name: "Owner",
    slug: "owner",
    description: "Full control over the organization.",
    permissions: ["*"],
    isSystem: true,
  },
  {
    name: "Admin",
    slug: "admin",
    description: "Manages organization members, roles and operations.",
    permissions: [
      "members.view",
      "members.invite",
      "members.update",
      "roles.view",
      "roles.create",
      "roles.update",
      "tickets.view",
      "tickets.create",
      "tickets.update",
      "tickets.assign",
      "reports.view",
    ],
    isSystem: true,
  },
  {
    name: "Agent",
    slug: "agent",
    description: "Handles and resolves assigned support tickets.",
    permissions: [
      "tickets.view",
      "tickets.create",
      "tickets.update",
      "tickets.assign",
    ],
    isSystem: true,
  },
  {
    name: "Requester",
    slug: "requester",
    description: "Creates support requests and views own tickets.",
    permissions: [
      "tickets.create",
      "tickets.view.own",
    ],
    isSystem: true,
  },
];

const seedRoles = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined");
    }

    setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(mongoURI);

    console.log("Connected to MongoDB Atlas");

    for (const role of systemRoles) {
      await Role.updateOne(
        {
          organizationId: null,
          slug: role.slug,
        },
        {
          $setOnInsert: {
            ...role,
            organizationId: null,
            status: "active",
          },
        },
        {
          upsert: true,
        }
      );

      console.log(`System role checked: ${role.name}`);
    }

    console.log("System roles seeded successfully");
  } catch (error) {
    console.error("Failed to seed system roles:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedRoles();
