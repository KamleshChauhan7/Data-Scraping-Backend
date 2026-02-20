import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const ProductMaster = centralDB.define(
  "ProductMaster",
  {
    product_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    product_key: {
      type: DataTypes.STRING(30),
      allowNull: false,
      comment: "seaneb, tiffin, news, etc",
    },

    product_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "products_master",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    underscored: true,

   
    indexes: [
      {
        unique: true,
        fields: ["product_key"],
      },
    ],
  }
);

export default ProductMaster;
