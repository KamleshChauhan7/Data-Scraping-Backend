import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

import slugify from "slugify";

const State = centralDB.define(
  "State",
  {
    state_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },

    state_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    state_short: {
      type: DataTypes.STRING(100),
      allowNull: true
    },

    state_slug: {
      type: DataTypes.STRING(200),
      allowNull: true
    },

    country_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false
    },

    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false
    }
  },
  {
    tableName: "state",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeCreate: (state) => {
        if (!state.state_slug && state.state_name) {
          state.state_slug = slugify(state.state_name, { lower: true });
        }
      },
      beforeUpdate: (state) => {
        state.updated_at = new Date();
      }
    },

    indexes: [
      { unique: true, fields: ["state_slug", "country_id"] },
      { fields: ["country_id"] }
    ]
  }
);

export default State;