// models/activationLogsModel.js
export default (sequelize, DataTypes) => {
  const ActivationLogs = sequelize.define(
    "ActivationLogs",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },

      distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      dealer_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      key_type: {
        type: DataTypes.ENUM("smart", "ultra"),
        allowNull: false,
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },

      imei: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "activation_logs",
      timestamps: true,
    }
  );

  return ActivationLogs;
};
