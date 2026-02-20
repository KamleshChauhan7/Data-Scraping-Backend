import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const PinCode = centralDB.define(
  "PinCode",
  {
    pincode_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    pincode: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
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
    tableName: "pincode",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeUpdate: (pin) => {
        pin.updated_at = new Date();
      },
    },
  }
);

export default PinCode;
