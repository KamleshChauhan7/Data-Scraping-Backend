import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const BusinessProduct = centralDB.define(
  "BusinessProduct",
  {
    business_product_id: {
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

    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "products_master",
        key: "product_id",
      },
    },

    is_registered: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    registered_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "business_products",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      {
        unique: true,
        fields: ["business_id", "product_id", "deleted_at"],
      },
      { fields: ["product_id", "deleted_at"] },
      { fields: ["registered_at"] },
      { fields: ["business_id", "deleted_at"] },
    ],
  },
);

export default BusinessProduct;
