export default (sequelize, DataTypes) => {
  const DistributorInfo = sequelize.define(
    "DistributorInfo",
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
      superdistributor_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      gst_number: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      
    },
    {
      tableName: "distributor_info",
      underscored: true,
      timestamps: true,
    }
  );

  // 🧩 Associations
  DistributorInfo.associate = (models) => {
    DistributorInfo.belongsTo(models.User, {
  foreignKey: "user_id",
  as: "User",
});

    DistributorInfo.belongsTo(models.User, {
      foreignKey: "superdistributor_id",
      as: "superdistributor",
    });
  };

  return DistributorInfo;
};
