import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Gst = centralDB.define(
  "Gst",
  {
    gst_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    gstin: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },

    reference_id: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },

    legal_name_of_business: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },

    trade_name_of_business: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },

    constitution_of_business: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    date_of_registration: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    gst_in_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      validate: {
        isIn: [[0, 1, 2, 3]],
      },
      comment: "0=active,1=cancelled,2=suspended,3=inactive",
    },

    last_update_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    principal_place_address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    principal_place_split_address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    company_type: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    gst_url: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    approval_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: [[0, 1, 2, 3]],
      },
      comment: "0=pending,1=approved,2=denied,3=hold",
    },

    is_approved_by: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "users",
        key: "user_id",
      },
    },

    reason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "gst",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { unique: true, fields: ["gstin", "deleted_at"] },
      { fields: ["reference_id"] },
      { fields: ["gst_in_status"] },
      { fields: ["approval_status"] },
    ],
  }
);

export default Gst;