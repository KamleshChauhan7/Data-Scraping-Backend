import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";


const UserAddress = centralDB.define(
  "UserAddress",
  {
    address_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    address_line: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    landmark: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },

    area_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    pincode_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },

    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },

    is_default_address: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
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
    tableName: "user_address",
    timestamps: false,
    underscored: true,

    hooks: {
      beforeUpdate: (address) => {
        address.updated_at = new Date();
      },
    },
  }
);

export default UserAddress;
