import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

import User from "./User.js";
import ProductMaster from "./ProductMaster.js";

const UserProduct = centralDB.define(
  "UserProduct",
  {
    user_product_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: User,
        key: "user_id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },

    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: ProductMaster,
        key: "product_id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },

    last_login_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    login_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    is_active: {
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
      allowNull: true,
    },
  },
  {
    tableName: "user_product",
    freezeTableName: true,

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      {
        unique: true,
        fields: ["user_id", "product_id", "deleted_at"],
      },
      { fields: ["user_id"] },
      { fields: ["product_id"] },
      { fields: ["is_active"] },
      { fields: ["deleted_at"] },
    ],
  }
);

export default UserProduct;
