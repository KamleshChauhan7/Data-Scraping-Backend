import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";
import slugify from "slugify";

const City = centralDB.define(
  "City",
  {
    city_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    city_name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },

    city_slug: {
      type: DataTypes.STRING(250),
      allowNull: true,
    },

    latitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },

    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },

    state_id: {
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
    tableName: "city",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeCreate: (city) => {
        if (!city.city_slug && city.city_name) {
          city.city_slug = slugify(city.city_name, { lower: true });
        }
      },
      beforeUpdate: (city) => {
        city.updated_at = new Date();
      },
    },

    indexes: [
      { unique: true, fields: ["city_slug", "state_id"] },

      { fields: ["state_id"] },
    ],
  }
);

export default City;
