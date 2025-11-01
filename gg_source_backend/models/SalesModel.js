// models/salesModel.js
export default (sequelize, DataTypes) => {
  const Sales = sequelize.define(
    "Sales",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      dealer_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      key_type: {
        type: DataTypes.ENUM("smart", "ultra"),
        allowNull: false,
      },

      quantity: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },

      transaction_type: {
        type: DataTypes.ENUM("credited", "debited"),
        allowNull: false,
      },

      remarks: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
    },
    {
      tableName: "sales",
      timestamps: true,
    }
  );

  return Sales;
};
