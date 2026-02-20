import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const MainCategory = centralDB.define(
  "main_category",
  {
    main_category_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    main_category_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true, // UNIQUE constraint for main_category_name to prevent duplicates
    },
    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "products_master",
        key: "product_id",
      },
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "main_category",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    
   
    indexes: [
      {
        name: "idx_main_category_product_id", 
        fields: ["product_id"],
      },
      {
        name: "idx_main_category_is_active", 
        fields: ["is_active"], 
      },
     
    ],
  }
);

export default MainCategory;