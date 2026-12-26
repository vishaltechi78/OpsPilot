import User from "../models/User";
import Organization from "../models/Organization";
import Role from "../models/Role";
import OrganizationMembership from "../models/OrganizationMembership";
import RefreshToken from "../models/RefreshToken";

const models = [
  User,
  Organization,
  Role,
  OrganizationMembership,
  RefreshToken,
];

export default models;