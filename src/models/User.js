import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

import TimeZone from "./TimeZone.js";
import City from "./City.js";

const User = centralDB.define(
  "User",
  {
    user_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    first_name: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    last_name: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    seaneb_id: {
      type: DataTypes.STRING(30),
      allowNull: false,
      set(value) {
        if (value && typeof value === "string") {
          this.setDataValue("seaneb_id", value.toLowerCase());
        }
      },
      references: {
        model: "seaneb_identifiers",
        key: "seaneb_id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
      comment: "Unique username across platform",
    },

    dob: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: true,
      },
    },

    gender: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      validate: {
        isIn: [[0, 1, 2]],
      },
      comment: "0=male, 1=female, 2=other",
    },

    country_code: {
      type: DataTypes.STRING(5),
      allowNull: false,
    },

    mobile_number: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },

    is_mobile_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    is_email_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    avatar: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    timezone_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: TimeZone,
        key: "timezone_id",
      },
    },

    home_town: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: City,
        key: "city_id",
      },
    },

    account_status: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isIn: [[0, 1, 2]],
      },
      comment: "0=inactive, 1=active, 2=blocked",
    },

    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    is_archived: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    archived_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    paranoid: true,
    deletedAt: "deleted_at",
    underscored: true,

    defaultScope: {
      where: {
        is_archived: false,
      },
    },

    indexes: [
      { unique: true, fields: ["country_code", "mobile_number", "deleted_at"] },
      { unique: true, fields: ["email", "deleted_at"] },
      { fields: ["email"] },
      { fields: ["mobile_number"] },
      { fields: ["seaneb_id"] },
      { fields: ["deleted_at"] },
      { fields: ["is_archived"] },
      { fields: ["timezone_id"] },
      { fields: ["home_town"] },
    ],
  }
);

export default User;
