import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Payment extends Model {}

Payment.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_id: { type: DataTypes.UUID, allowNull: false },
    payment_provider: { type: DataTypes.STRING, allowNull: false },
    provider_payment_id: { type: DataTypes.STRING, allowNull: false },
    amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    status: { type: DataTypes.ENUM("pending", "succeeded", "failed", "refunded"), defaultValue: "pending" },
    raw_response: { type: DataTypes.JSONB, allowNull: true }
  },
  {
    sequelize,
    modelName: "Payment",
    tableName: "payments",
    timestamps: true,
    underscored: true
  }
);

export default Payment;


