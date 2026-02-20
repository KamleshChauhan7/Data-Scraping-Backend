import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

import slugify from "slugify";

const Area = centralDB.define(
  "Area",
  {
    area_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    area_name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },

    area_slug: {
      type: DataTypes.STRING(250),
      allowNull: true,
    },

    city_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    timezone_id: {
      type: DataTypes.UUID,
      allowNull: true, 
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
    tableName: "area",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeCreate: (area) => {
        if (!area.area_slug && area.area_name) {
          area.area_slug = slugify(area.area_name, { lower: true });
        }
      },
      beforeUpdate: (area) => {
        area.updated_at = new Date();
      },
    },

    indexes: [
      { unique: true, fields: ["area_slug", "city_id"] },
      { fields: ["city_id"] },
    ],
  }
);

export default Area;