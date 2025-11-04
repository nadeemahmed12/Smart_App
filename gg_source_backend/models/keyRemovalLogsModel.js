export default (sequelize, DataTypes) => {
  const KeyRemovalLogs = sequelize.define(
    "KeyRemovalLogs",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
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
      distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
      },
      super_distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
      },
      key_type: {
        type: DataTypes.ENUM("smart", "ultra"),
        allowNull: false,
      },
      quantity_removed: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      remarks: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: "",
      },
    },
    {
      tableName: "key_removal_logs",
      underscored: true,
      timestamps: true,
    }
  );

  return KeyRemovalLogs;
};
