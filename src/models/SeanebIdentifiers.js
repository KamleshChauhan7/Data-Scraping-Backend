import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const SeanebIdentifier = centralDB.define(
  "SeanebIdentifier",
  {
    seaneb_id: {
      type: DataTypes.STRING(30),
      allowNull: false,
      primaryKey: true,
      unique: true,

      validate: {
        is: /^(?!-)(?=.*[a-z])[a-z0-9-]{6,30}(?<!-)$/,
      },
      set(value) {
        if (!value) return;
        this.setDataValue("seaneb_id", value.trim().toLowerCase());
      },

      comment: "Unique Seaneb username reserved for user or business",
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
    tableName: "seaneb_identifiers",
    timestamps: false,
    underscored: true,

    indexes: [
      {
        unique: true,
        fields: ["seaneb_id"],
      },
    ],
  }
);

export default SeanebIdentifier;