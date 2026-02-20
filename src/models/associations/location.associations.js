import Country from "../Country.js";
import State from "../State.js";
import City from "../City.js";
import Area from "../Area.js";
import Branch from "../Branch.js";
import Business from "../Business.js";
import BusinessProduct from "../BusinessProduct.js";

// Country → State
Country.hasMany(State, { foreignKey: "country_id" });
State.belongsTo(Country, { foreignKey: "country_id" });

// State → City
State.hasMany(City, { foreignKey: "state_id" });
City.belongsTo(State, { foreignKey: "state_id" });

// City → Area
City.hasMany(Area, { foreignKey: "city_id" });
Area.belongsTo(City, { foreignKey: "city_id" });

// Area → Branch
Area.hasMany(Branch, { foreignKey: "area_id" });
Branch.belongsTo(Area, { foreignKey: "area_id" });

// Business → Branch
Business.hasMany(Branch, { foreignKey: "business_id" });
Branch.belongsTo(Business, { foreignKey: "business_id" });

// Business → BusinessProduct
Business.hasMany(BusinessProduct, { foreignKey: "business_id" });
BusinessProduct.belongsTo(Business, { foreignKey: "business_id" });
