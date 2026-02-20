import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Business = centralDB.define(
  "Business",
  {
    business_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    business_name: {
      type: DataTypes.STRING(30),
      allowNull: false,
      comment: "Official registered business name",
    },

    display_name: {
      type: DataTypes.STRING(30),
      allowNull: false,
      comment: "Name shown on Seaneb platform",
    },

    business_logo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    main_category_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "main_category",
        key: "main_category_id",
      },
    },

    business_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: [[0, 1, 2, 3]],
      },
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "businesses",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { fields: ["main_category_id"] },
      { fields: ["business_status"] },
      { fields: ["deleted_at"] },
    ],
  }
);

export default Business;
