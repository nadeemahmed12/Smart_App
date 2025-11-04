export default (sequelize, DataTypes) => {
  const ActivationLogs = sequelize.define(
    "ActivationLogs",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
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
      key_type: {
        type: DataTypes.ENUM("smart", "ultra"),
        allowNull: false,
      },
      quantity: {
        type: DataTypes.BIGINT,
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
      underscored: true,
      timestamps: true,
    }
  );

  return ActivationLogs;
};
