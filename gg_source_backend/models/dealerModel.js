export default (sequelize, DataTypes) => {
  const DealerInfo = sequelize.define(
    "DealerInfo",
    {
      user_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      distributor_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      shop_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      area: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      max_devices: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: "dealer_info",
      underscored: true,
      timestamps: true,
    }
  );

  return DealerInfo;
};
