import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class ShippingAddress extends Model {}

ShippingAddress.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    customer_id: { type: DataTypes.UUID, allowNull: false },
    contact_name: { type: DataTypes.STRING, allowNull: true },
    address: { type: DataTypes.JSONB, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: true }
  },
  {
    sequelize,
    modelName: "ShippingAddress",
    tableName: "shipping_addresses",
    timestamps: true,
    underscored: true
  }
);

export default ShippingAddress;


