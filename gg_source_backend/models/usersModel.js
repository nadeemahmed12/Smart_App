import { DataTypes } from "sequelize";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      name: DataTypes.STRING,
      email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true,
      },
      role: {
        type: DataTypes.ENUM("admin", "superdistributor", "distributor", "dealer"),
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      company_name: DataTypes.STRING,
      mobile: DataTypes.STRING,
      country: DataTypes.TEXT,
      state: DataTypes.TEXT,
      city: DataTypes.TEXT,
      address: DataTypes.TEXT,
      dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      gst: {
  type: DataTypes.STRING(50),
  allowNull: true,
},
      password: DataTypes.STRING,
      // ✅ Newly added field
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    },
    {
      tableName: "users",
      underscored: true,
      timestamps: true,
    }
  );

  return User;
};
