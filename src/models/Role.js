import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Role = centralDB.define(
  "Role",
  {
    role_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    role_name: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },

    is_default: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "roles",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,
  }
);

export default Role;
