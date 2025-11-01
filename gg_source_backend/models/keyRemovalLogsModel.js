// models/keyRemovalLogsModel.js
export default (sequelize, DataTypes) => {
  const KeyRemovalLogs = sequelize.define(
    "KeyRemovalLogs",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      dealer_id: {
        type: DataTypes.BIGINT, // must match users.id
        allowNull: true,
      },
      key_type: {
        type: DataTypes.ENUM("smart", "ultra"),
        allowNull: false,
      },
      quantityRemoved: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      remarks: {
        type: DataTypes.STRING,
        defaultValue: "",
      },
    },
    {
      tableName: "key_removal_logs",
      timestamps: true,
    }
  );

  return KeyRemovalLogs;
};
