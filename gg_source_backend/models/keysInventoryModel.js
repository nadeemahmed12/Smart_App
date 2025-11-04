export default (sequelize, DataTypes) => {
  const KeysInventory = sequelize.define(
    "KeysInventory",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      // 🔗 Reference to User (generic user_id for all roles)
      user_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      // 🔗 Optional role-based relationships
      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      dealer_id: {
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
        type: DataTypes.ENUM("smart", "ultrasmart"),
        allowNull: false,
      },

      total_keys: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
      },

      available_keys: {
        type: DataTypes.BIGINT,
        defaultValue: 0,
      },
    },
    {
      tableName: "keys_inventory",
      underscored: true,
      timestamps: true,
    }
  );

  return KeysInventory;
};
