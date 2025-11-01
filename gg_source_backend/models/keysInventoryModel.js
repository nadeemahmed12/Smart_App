import { DataTypes } from "sequelize";

export default (sequelize, DataTypes) => {
  const KeysInventory = sequelize.define(
    "KeysInventory",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.BIGINT, // must match users.id
        allowNull: false,
      },
      distributor_id: { type: DataTypes.BIGINT }, // add this
      dealer_id: { type: DataTypes.BIGINT }, // add this
      // 🆕 Add this field for Super Distributor reference
      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      status: {
        type: DataTypes.ENUM("available", "used"),
        defaultValue: "available",
      },
      key_type: {
        type: DataTypes.ENUM("smart", "ultrasmart"), // ✅ correct options
        allowNull: false,
      } ,
      totalKeys: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      availableKeys: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: "keys_inventory",
      timestamps: true,
    }

    
  );
  

  return KeysInventory;
};
