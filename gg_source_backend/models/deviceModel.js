export default (sequelize, DataTypes) => {
  const Device = sequelize.define(
    "Device",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      dealer_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      mobile: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      imei: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      imei2: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      keyType: {
        type: DataTypes.ENUM("smart", "ultra_smart"),
        defaultValue: "smart",
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "blocked"),
        defaultValue: "inactive",
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },
    {
      tableName: "devices",
      underscored: true,
      timestamps: true,
    }
  );

  Device.associate = (models) => {
    Device.belongsTo(models.User, {
      foreignKey: "dealer_id",
      as: "dealer",
    });
  };

  return Device;
};
