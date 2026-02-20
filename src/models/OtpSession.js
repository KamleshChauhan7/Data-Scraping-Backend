import { DataTypes } from "sequelize";
import { centralDB } from "../config/db.js";

const OtpSession = centralDB.define(
  "OtpSession",
  {
    otp_session_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "users",
        key: "user_id",
      },
      onDelete: "CASCADE",
    },

    identifier: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    identifier_type: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      comment: "0=mobile, 1=email",
      validate: {
        isIn: [[0, 1]],
      },
    },

    purpose: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      comment:
        "0=signup,1=login,2=verify_mobile,3=verify_email,4=user_profile_updation,5=business_profile_updation,6=branch_mobile_verification,7=branch_email_verification",
      validate: {
        isIn: [[0, 1, 2, 3, 4, 5, 6, 7]],
      },
    },

    channel: {
      type: DataTypes.STRING(20),
      allowNull: true,
      validate: {
        isIn: [["sms", "email", "whatsapp"]],
      },
    },

    otp_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    attempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    resend_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    hourly_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    first_request_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    last_request_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    blocked_until: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    verified_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    request_ip: {
      type: DataTypes.STRING(50),
    },

    user_agent: {
      type: DataTypes.TEXT,
    },

    device_id: {
      type: DataTypes.STRING(200),
    },

    deleted_at: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "otp_sessions",

    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    paranoid: true,
    deletedAt: "deleted_at",

    underscored: true,

    indexes: [
      { fields: ["identifier"] },
      { fields: ["user_id"] },
      { fields: ["expires_at"] },
      { fields: ["is_verified"] },
      { fields: ["blocked_until"] },
      { fields: ["identifier", "is_verified", "deleted_at"] },

      {
        name: "otp_sessions_identifier_purpose",
        unique: true,
        fields: ["identifier", "purpose"],
        where: {
          is_verified: false,
          deleted_at: null,
        },
      },
    ],
  }
);

export default OtpSession;
