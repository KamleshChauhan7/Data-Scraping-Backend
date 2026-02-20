import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const BusinessGallery = centralDB.define(
  "BusinessGallery",
  {
    gallery_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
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

    media_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    media_type: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: [[0, 1]], // 0=image, 1=video
      },
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "business_gallery",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { fields: ["branch_id"] },
      { fields: ["media_type"] },
      { fields: ["is_active"] },
      { fields: ["deleted_at"] },
    ],
  }
);

export default BusinessGallery;
