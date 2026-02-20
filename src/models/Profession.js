import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const Profession = centralDB.define("Profession", {
  profession_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  
  product_id: {
    type: DataTypes.UUID,
    allowNull: false,
    comment: "Link to Product Master",
  },

  profession_name: {
    type: DataTypes.STRING,
    allowNull: false,
    trim: true,
  },


  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "professions",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  indexes: [
    {
      unique: true,
      fields: ['product_id', 'profession_name'],
      name: 'unique_profession_per_product',
    }
  ]
});

export default Profession;