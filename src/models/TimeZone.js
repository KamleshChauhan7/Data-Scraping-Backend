import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const TimeZone = centralDB.define(
  "TimeZone",
  {
    timezone_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      field: "timezone_id", 
    },

    time_zone_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: "time_zone_name", 
      comment: 'IANA timezone, e.g. "Asia/Kolkata"',
    },
  },
  {
    tableName: "timezones",
    freezeTableName: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,

    indexes: [
      {
        unique: true,
        fields: ["time_zone_name"],
      },
    ],
  }
);

export default TimeZone;
