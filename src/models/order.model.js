import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Order extends Model {}

Order.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_number: { type: DataTypes.STRING, allowNull: false, unique: true },
    customer_id: { type: DataTypes.UUID, allowNull: false },
    user_id: { type: DataTypes.UUID, allowNull: false },
    status: {
      type: DataTypes.ENUM("draft", "placed", "paid", "processing", "completed", "cancelled"),
      defaultValue: "draft"
    },
    total_ex_vat: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    total_incl_vat: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    shipping_address_id: { type: DataTypes.UUID, allowNull: true },
    placed_at: { type: DataTypes.DATE, allowNull: true }
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    timestamps: true,
    underscored: true
  }
);

export default Order;


