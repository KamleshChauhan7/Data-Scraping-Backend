import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";
import slugify from "slugify";

const Country = centralDB.define(
  "Country",
  {
    country_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    country_short_name: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },

    country_name: {
      type: DataTypes.STRING(100),
      allowNull: false, 
    },

    language_code: {
      type: DataTypes.STRING(10),
      allowNull: false, 
    },

    country_slug: {
      type: DataTypes.STRING(150),
      allowNull: true,
      unique: true,
    },

    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },

    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  },
  {
    tableName: "country",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeCreate: (country) => {
        if (!country.country_slug && country.country_name) {
          country.country_slug = slugify(country.country_name, { lower: true });
        }
      },
      beforeUpdate: (country) => {
        country.updated_at = new Date();
      },
    },
  }
);

export default Country;