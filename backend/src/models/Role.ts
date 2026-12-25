import mongoose, { mongo, Schema } from "mongoose";

export interface IRole extends Document {
    name: string,
    slug: string,
    description?: string,
    organizationId?: mongoose.Types.ObjectId | null,
    permission: string[],
    isSystem: boolean,
    status: "active" | "inactive",
    createdAt: Date,
    updatedAt: Date,
}

const roleSchema = new Schema<IRole>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50,
        },

        slug: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
            maxlength: 250,
        },

        organizationId: {
            type: Schema.Types.ObjectId,
            ref: "Organization",
            default: null,
        },

        permission: {
            type: [String],
            default: [],
        },

        isSystem: {
            type: Boolean,
            default: false,
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

const Role = mongoose.model<IRole>("Role", roleSchema);

export default Role;