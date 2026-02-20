import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Branch = centralDB.define(
  "Branch",
  {
    branch_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    business_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "businesses",
        key: "business_id",
      },
      onDelete: "CASCADE",
    },

    seaneb_id: {
      type: DataTypes.STRING(30),
      allowNull: false,
      references: {
        model: "seaneb_identifiers",
        key: "seaneb_id",
      },
    },

    gst_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "gst",
        key: "gst_id",
      },
    },

    primary_number: {
      type: DataTypes.STRING(15),
      allowNull: false,
      validate: { len: [7, 15] },
    },

    whatsapp_number: {
      type: DataTypes.STRING(15),
      allowNull: true,
      validate: { len: [7, 15] },
    },

    business_email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: { isEmail: true },
    },

    about_branch: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    landmark: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },

    gmaps_id: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    timezone_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "timezones",
        key: "timezone_id",
      },
    },

    latitude: {
      type: DataTypes.DECIMAL(10, 6),
      allowNull: false,
    },

    longitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false,
    },

    area_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "area",
        key: "area_id",
      },
    },

    pincode_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "pincode",
        key: "pincode_id",
      },
    },

    pan_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    gst_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    branch_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: { isIn: [[0, 1, 2]] },
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "branches",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { fields: ["business_id", "deleted_at"] },
      { fields: ["timezone_id"] },
      { fields: ["area_id"] },
      { fields: ["pincode_id"] },
      { unique: true, fields: ["primary_number", "deleted_at"] },
      { unique: true, fields: ["whatsapp_number", "deleted_at"] },
      { unique: true, fields: ["business_email", "deleted_at"] },
    ],
  },
);

export default Branch;
