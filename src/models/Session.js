import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Session = centralDB.define(
  "Session",
  {
    session_id: {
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

    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "products_master",
        key: "product_id",
      },
    },

    device_id: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },

    device_type: {
      type: DataTypes.STRING(20),
      allowNull: true,
      validate: {
        isIn: [["web", "android", "ios"]],
      },
    },

    refresh_token_hash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    csrf_token: {
      type: DataTypes.STRING(128),
      allowNull: true,
},

    refresh_token_expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    user_agent: {
      type: DataTypes.STRING,
    },

    ip_address: {
      type: DataTypes.STRING(50),
    },

    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    last_used_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    revoked_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "sessions",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,
    indexes: [
      { fields: ["user_id"] },
      { fields: ["device_id"] },
      { fields: ["product_id"] },

      { unique: true, fields: ["refresh_token_hash"] },

      { fields: ["expires_at"] },
      { fields: ["revoked_at"] },
      { fields: ["is_active"] },

      { fields: ["user_id", "device_id", "is_active"] },
      { fields: ["user_id", "is_active", "deleted_at"] },
    ],
  },
);

export default Session;
