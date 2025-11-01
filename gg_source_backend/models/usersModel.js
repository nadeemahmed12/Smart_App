import { DataTypes } from "sequelize";

export default (sequelize) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true, allowNull: true },
    
    role: DataTypes.ENUM('admin','superdistributor','distributor','dealer'),
    parent_id: DataTypes.BIGINT,
    company_name: DataTypes.STRING,
    mobile: DataTypes.STRING,
    country: DataTypes.TEXT,
    state:DataTypes.TEXT,
    city:DataTypes.TEXT,
    address:DataTypes.TEXT,
    dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    password: DataTypes.STRING,
    confirmpassword:DataTypes.STRING,


    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    tableName: 'users',
    underscored: true,
    timestamps: true
  });

 User.associate = (models) => {
  // ✅ Self-association: Super Distributor → Distributors
  models.User.hasMany(models.User, {
    as: "children",
    foreignKey: "parent_id",
  });

  models.User.belongsTo(models.User, {
    as: "parent",
    foreignKey: "parent_id",
  });

  // ✅ Other associations
  models.User.hasMany(models.Device, { foreignKey: "dealer_id" });
  
};

  return User;
};
