
import mongoose, { Document, Schema } from "mongoose";

export interface IOrganizationMembership extends Document {
  userId: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  roleId: mongoose.Types.ObjectId;
  status: "invited" | "active" | "suspended";
  joinedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const organizationMembershipSchema =
  new Schema<IOrganizationMembership>(
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      organizationId: {
        type: Schema.Types.ObjectId,
        ref: "Organization",
        required: true,
      },

      roleId: {
        type: Schema.Types.ObjectId,
        ref: "Role",
        required: true,
      },

      status: {
        type: String,
        enum: ["invited", "active", "suspended"],
        default: "invited",
        required: true,
      },

      joinedAt: {
        type: Date,
        default: null,
      },
    },
    {
      timestamps: true,
    }
  );

// Prevent duplicate membership in the same organization.
organizationMembershipSchema.index(
  { userId: 1, organizationId: 1 },
  { unique: true }
);

// Useful for retrieving organization members.
organizationMembershipSchema.index({
  organizationId: 1,
  status: 1,
});

// Useful for retrieving a user's organizations.
organizationMembershipSchema.index({
  userId: 1,
  status: 1,
});

const OrganizationMembership =
  mongoose.model<IOrganizationMembership>(
    "OrganizationMembership",
    organizationMembershipSchema
  );

export default OrganizationMembership;
