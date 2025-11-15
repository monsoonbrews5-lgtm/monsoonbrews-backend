import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Customer extends Model {}

Customer.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    customer_type: {
      type: DataTypes.ENUM("individual", "business"),
      allowNull: false
    },
    vat_number: { type: DataTypes.STRING },
    billing_email: { type: DataTypes.STRING },
    approved: { type: DataTypes.BOOLEAN, defaultValue: true }
  },
  {
    sequelize,
    modelName: "Customer",
    tableName: "customers",
    timestamps: true,
    underscored: true
  }
);

export default Customer;
