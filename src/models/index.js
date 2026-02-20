import { centralDB } from "../config/db.js";

import User from "./User.js";
import UserAddress from "./UserAddress.js";
import PinCode from "./PinCode.js";
import State from "./State.js";
import Country from "./Country.js";
import City from "./City.js";
import Area from "./Area.js";
import OtpSession from "./OtpSession.js";
import Session from "./Session.js";
import TimeZone from "./TimeZone.js";

import ProductMaster from "./ProductMaster.js";
import MainCategory from "./MainCategory.js";

import Business from "./Business.js";
import Branch from "./Branch.js";
import UserBranch from "./UserBranch.js";

import Gst from "./Gst.js";
import Pan from "./Pan.js";
import Profession from "./Profession.js";
import SeanebIdentifier from "./SeanebIdentifiers.js";
import BusinessProduct from "./BusinessProduct.js";
import Role from "./Role.js";


import UserProduct from "./UserProduct.js";

import BusinessGallery from "./BusinessGallery.js";


User.belongsTo(TimeZone, { foreignKey: "timezone_id" });
TimeZone.hasMany(User, { foreignKey: "timezone_id" });

User.belongsTo(City, { foreignKey: "home_town" });
City.hasMany(User, { foreignKey: "home_town" });

City.belongsTo(TimeZone, { foreignKey: "timezone_id" });
TimeZone.hasMany(City, { foreignKey: "timezone_id" });

Area.belongsTo(City, { foreignKey: "city_id" });
City.hasMany(Area, { foreignKey: "city_id" });

Area.belongsTo(TimeZone, { foreignKey: "timezone_id" });
TimeZone.hasMany(Area, { foreignKey: "timezone_id" });



ProductMaster.hasMany(MainCategory, { foreignKey: "product_id" });
MainCategory.belongsTo(ProductMaster, { foreignKey: "product_id" });

MainCategory.hasMany(Business, { foreignKey: "main_category_id" });
Business.belongsTo(MainCategory, { foreignKey: "main_category_id" });

Business.hasMany(Branch, { foreignKey: "business_id" });
Branch.belongsTo(Business, { foreignKey: "business_id" });

Branch.hasMany(UserBranch, { foreignKey: "branch_id" });
UserBranch.belongsTo(Branch, { foreignKey: "branch_id" });

Branch.hasMany(BusinessGallery, { foreignKey: "branch_id" });
BusinessGallery.belongsTo(Branch, { foreignKey: "branch_id" });


User.belongsToMany(Branch, {
  through: UserBranch,
  foreignKey: "user_id",
});
Branch.belongsToMany(User, {
  through: UserBranch,
  foreignKey: "branch_id",
});

Role.hasMany(UserBranch, { foreignKey: "role_id" });
UserBranch.belongsTo(Role, { foreignKey: "role_id" });


Business.belongsToMany(ProductMaster, {
  through: BusinessProduct,
  foreignKey: "business_id",
});
ProductMaster.belongsToMany(Business, {
  through: BusinessProduct,
  foreignKey: "product_id",
});

Business.hasMany(BusinessProduct, { foreignKey: "business_id" });
BusinessProduct.belongsTo(Business, { foreignKey: "business_id" });

ProductMaster.hasMany(BusinessProduct, { foreignKey: "product_id" });
BusinessProduct.belongsTo(ProductMaster, { foreignKey: "product_id" });



User.belongsToMany(ProductMaster, {
  through: UserProduct,
  foreignKey: "user_id",
});

ProductMaster.belongsToMany(User, {
  through: UserProduct,
  foreignKey: "product_id",
});

UserProduct.belongsTo(User, { foreignKey: "user_id" });
User.hasMany(UserProduct, { foreignKey: "user_id" });

UserProduct.belongsTo(ProductMaster, { foreignKey: "product_id" });
ProductMaster.hasMany(UserProduct, { foreignKey: "product_id" });



Business.hasOne(Pan, { foreignKey: "business_id" });
Pan.belongsTo(Business, { foreignKey: "business_id" });

Business.hasMany(Gst, { foreignKey: "business_id" });
Gst.belongsTo(Business, { foreignKey: "business_id" });



Profession.hasMany(User, { foreignKey: "profession_id" });
User.belongsTo(Profession, { foreignKey: "profession_id" });



User.hasOne(SeanebIdentifier, { foreignKey: "user_id" });
SeanebIdentifier.belongsTo(User, { foreignKey: "user_id" });



export {
  centralDB,
  User,
  UserAddress,
  PinCode,
  State,
  Country,
  City,
  Area,
  OtpSession,
  Session,
  TimeZone,
  ProductMaster,
  MainCategory,
  Business,
  Branch,
  UserBranch,
  Role,
  Gst,
  Pan,
  Profession,
  SeanebIdentifier,
  BusinessProduct,
  UserProduct, 
  BusinessGallery,

};
