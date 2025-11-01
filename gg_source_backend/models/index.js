import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";

// Import all models
import usersModel from "./usersModel.js";
import superDistributorModel from "./superDistributorModel.js";
import distributorModel from "./distributorModel.js";
import dealerModel from "./dealerModel.js";
import deviceModel from "./deviceModel.js";



// ✅ New models
import keysInventoryModel from "./keysInventoryModel.js";
import activationLogsModel from "./activationLogsModel.js";
import keyRemovalLogsModel from "./keyRemovalLogsModel.js";
import salesModel from "./SalesModel.js";


const db = {};
db.sequelize = sequelize;

// Initialize models
db.User = usersModel(sequelize, DataTypes);
db.SuperDistributorInfo = superDistributorModel(sequelize, DataTypes);
db.DistributorInfo = distributorModel(sequelize, DataTypes);
db.DealerInfo = dealerModel(sequelize, DataTypes);
db.Device = deviceModel(sequelize, DataTypes);


db.KeysInventory = keysInventoryModel(sequelize, DataTypes);
db.ActivationLogs = activationLogsModel(sequelize, DataTypes);
db.Sales = salesModel(sequelize, DataTypes);
db.KeyRemovalLogs = keyRemovalLogsModel(sequelize, DataTypes);

// ✅ Define associations (relations)

// Each user can have one SuperDistributorInfo / DistributorInfo / DealerInfo
db.User.hasOne(db.SuperDistributorInfo, { 
  foreignKey: "user_id", 
  as: "SuperDistributorInfo"        // ✅ add alias
});

db.SuperDistributorInfo.belongsTo(db.User, { 
  foreignKey: "user_id", 
  as: "User"                        // ✅ alias for reverse link
});

db.User.hasOne(db.DistributorInfo, {
  foreignKey: "user_id",
  as: "DistributorInfo",
});
db.DistributorInfo.belongsTo(db.User, {
  foreignKey: "user_id",
  as: "User",
});

db.DistributorInfo.belongsTo(db.User, {
  foreignKey: "superdistributor_id",
  as: "SuperDistributor",
});


db.User.hasOne(db.DealerInfo, { foreignKey: "user_id" });
db.DealerInfo.belongsTo(db.User, { foreignKey: "user_id" });

// A dealer can have many devices
db.User.hasMany(db.Device, { foreignKey: "dealer_id" });
db.Device.belongsTo(db.User, { foreignKey: "dealer_id" });

// ✅ Self-association: Super Distributor → Distributors
db.User.hasMany(db.User, { as: "children", foreignKey: "parent_id" });
db.User.belongsTo(db.User, { as: "parent", foreignKey: "parent_id" });

// ✅ KeysInventory relation
db.User.hasMany(db.KeysInventory, { foreignKey: "user_id", as: "KeysInventories" });
db.KeysInventory.belongsTo(db.User, { foreignKey: "user_id", as: "User" });

// ✅ ActivationLogs relation
db.ActivationLogs.belongsTo(db.User, { foreignKey: "dealer_id" });
db.User.hasMany(db.ActivationLogs, { foreignKey: "dealer_id" });

// ✅ Sales relation
db.User.hasMany(db.Sales, { foreignKey: "dealer_id", as: "DealerSales" });
db.User.hasMany(db.Sales, { foreignKey: "distributor_id", as: "DistributorSales" });
db.User.hasMany(db.Sales, { foreignKey: "super_distributor_id", as: "SuperDistributorSales" });

db.Sales.belongsTo(db.User, { as: "SuperDistributor", foreignKey: "super_distributor_id" });
db.Sales.belongsTo(db.User, { as: "Distributor", foreignKey: "distributor_id" });
db.Sales.belongsTo(db.User, { as: "Dealer", foreignKey: "dealer_id" });



// ✅ KeyRemovalLogs relation
db.KeyRemovalLogs.belongsTo(db.User, { foreignKey: "dealer_id" });
db.User.hasMany(db.KeyRemovalLogs, { foreignKey: "dealer_id" });
export default db;
