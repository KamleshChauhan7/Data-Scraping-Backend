import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Pan = centralDB.define(
  "Pan",
  {
    pan_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    reference_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      comment: "Cashfree reference id",
    },

    verification_id: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },

    pan_number: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },

    pan_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: [[0, 1, 2, 3, 4]],
      },
      comment: "0=pending,1=valid,2=invalid,3=deleted,4=deactivated",
    },

    name_provided: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    first_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    last_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },

    pan_type: {
      type: DataTypes.STRING(30),
      allowNull: true,
    },

    gender: {
      type: DataTypes.SMALLINT,
      allowNull: true,
      validate: {
        isIn: [[0, 1, 2]],
      },
      comment: "0=male,1=female,2=other",
    },

    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    aadhaar_linked: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    masked_aadhaar_number: {
      type: DataTypes.STRING(12),
      allowNull: true,
    },

    address: {
      type: DataTypes.JSONB,
      allowNull: true,
    },

    pan_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    is_approved: {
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

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "pan",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { unique: true, fields: ["pan_number", "deleted_at"] },
      { fields: ["reference_id"] },
      { fields: ["verification_id"] },
      { fields: ["pan_status"] },
      { fields: ["is_approved"] },
    ],
  }
);

export default Pan;
