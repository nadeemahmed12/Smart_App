export default (sequelize, DataTypes) => {
  const Sales = sequelize.define(
    "Sales",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      // 🔗 Role-based references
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
        onDelete: "CASCADE",
      },

      super_distributor_id: {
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
      underscored: true,
      timestamps: true,
    }
  );

  return Sales;
};
