import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const UserBranch = centralDB.define(
  "UserBranch",
  {
    user_branch_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "users",
        key: "user_id",
      },
      onDelete: "CASCADE",
    },

    branch_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "branches",
        key: "branch_id",
      },
      onDelete: "CASCADE",
    },

    role_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "roles",
        key: "role_id",
      },
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: "Active/inactive mapping",
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "user_branches",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      {
        unique: true,
        fields: ["user_id", "branch_id", "deleted_at"],
      },

      { fields: ["user_id", "deleted_at"] },
      { fields: ["branch_id", "deleted_at"] },
      // { fields: ["role_id"] },
      { fields: ["user_id", "is_active", "deleted_at"] },
    ],
  }
);

export default UserBranch;