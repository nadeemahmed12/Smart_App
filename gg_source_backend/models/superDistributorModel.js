export default (sequelize, DataTypes) => {
  const SuperDistributorInfo = sequelize.define(
    "SuperDistributorInfo",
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
      max_distributors: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      gst_number: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      total_keys: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      remarks: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      login_as: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      key_deduction: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "superdistributor_info",
      underscored: true,
      timestamps: true,
    }
  );

  return SuperDistributorInfo;
};
