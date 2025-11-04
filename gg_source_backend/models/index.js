import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";

// Import all models
import usersModel from "./usersModel.js";
import superDistributorModel from "./superDistributorModel.js";
import distributorModel from "./distributorModel.js";
import dealerModel from "./dealerModel.js";
import deviceModel from "./deviceModel.js";
import keysInventoryModel from "./keysInventoryModel.js";
import activationLogsModel from "./activationLogsModel.js";
import keyRemovalLogsModel from "./keyRemovalLogsModel.js";
import salesModel from "./SalesModel.js";

const db = {};

// Initialize Sequelize instance
db.sequelize = sequelize;

// Initialize models
db.User = usersModel(sequelize, DataTypes);
db.SuperDistributorInfo = superDistributorModel(sequelize, DataTypes);
db.DistributorInfo = distributorModel(sequelize, DataTypes);
db.DealerInfo = dealerModel(sequelize, DataTypes);
db.Device = deviceModel(sequelize, DataTypes);
db.KeysInventory = keysInventoryModel(sequelize, DataTypes);
db.ActivationLogs = activationLogsModel(sequelize, DataTypes);
db.KeyRemovalLogs = keyRemovalLogsModel(sequelize, DataTypes);
db.Sales = salesModel(sequelize, DataTypes);

// ====================================
// ✅ All Associations in One Place
// ====================================

// User → SuperDistributorInfo / DistributorInfo / DealerInfo
db.User.hasOne(db.SuperDistributorInfo, { foreignKey: "user_id", as: "SuperDistributorInfo" });
db.SuperDistributorInfo.belongsTo(db.User, { foreignKey: "user_id", as: "User" });

db.User.hasOne(db.DistributorInfo, { foreignKey: "user_id", as: "DistributorInfo" });
db.DistributorInfo.belongsTo(db.User, { foreignKey: "user_id", as: "User" });

db.DistributorInfo.belongsTo(db.User, { foreignKey: "superdistributor_id", as: "SuperDistributor" });

db.User.hasOne(db.DealerInfo, { foreignKey: "user_id", as: "DealerInfo" });
db.DealerInfo.belongsTo(db.User, { foreignKey: "user_id", as: "User" });

// Dealer → Device
db.User.hasMany(db.Device, { foreignKey: "dealer_id", as: "Devices" });
db.Device.belongsTo(db.User, { foreignKey: "dealer_id", as: "Dealer" });

// Self-association: SuperDistributor → Distributor
db.User.hasMany(db.User, { as: "children", foreignKey: "parent_id" });
db.User.belongsTo(db.User, { as: "parent", foreignKey: "parent_id" });

// User → KeysInventory (1:N)
db.User.hasMany(db.KeysInventory, { foreignKey: "user_id", as: "KeysInventories" });
db.KeysInventory.belongsTo(db.User, { foreignKey: "user_id", as: "User" });

// Optional: if you want direct role-based tracking
db.User.hasMany(db.KeysInventory, { foreignKey: "dealer_id", as: "DealerKeys" });
db.User.hasMany(db.KeysInventory, { foreignKey: "distributor_id", as: "DistributorKeys" });
db.User.hasMany(db.KeysInventory, { foreignKey: "super_distributor_id", as: "SuperDistributorKeys" });

// Activation Logs ↔ User (Dealer side)
db.User.hasMany(db.ActivationLogs, { foreignKey: "dealer_id", as: "ActivationLogs" });
db.ActivationLogs.belongsTo(db.User, { foreignKey: "dealer_id", as: "Dealer" });

// Optional (if you want to fetch by Distributor or Super Distributor too)
db.User.hasMany(db.ActivationLogs, { foreignKey: "distributor_id", as: "DistributorActivationLogs" });
db.ActivationLogs.belongsTo(db.User, { foreignKey: "distributor_id", as: "Distributor" });

db.User.hasMany(db.ActivationLogs, { foreignKey: "super_distributor_id", as: "SuperDistributorActivationLogs" });
db.ActivationLogs.belongsTo(db.User, { foreignKey: "super_distributor_id", as: "SuperDistributor" });

// Sales Relations
db.User.hasMany(db.Sales, { foreignKey: "dealer_id", as: "DealerSales" });
db.User.hasMany(db.Sales, { foreignKey: "distributor_id", as: "DistributorSales" });
db.User.hasMany(db.Sales, { foreignKey: "super_distributor_id", as: "SuperDistributorSales" });

db.Sales.belongsTo(db.User, { as: "SuperDistributor", foreignKey: "super_distributor_id" });
db.Sales.belongsTo(db.User, { as: "Distributor", foreignKey: "distributor_id" });
db.Sales.belongsTo(db.User, { as: "Dealer", foreignKey: "dealer_id" });

// Key Removal Logs
db.User.hasMany(db.KeyRemovalLogs, { foreignKey: "dealer_id", as: "KeyRemovalLogs" });
db.KeyRemovalLogs.belongsTo(db.User, { foreignKey: "dealer_id", as: "Dealer" });

export default db;
