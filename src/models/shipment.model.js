import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Shipment extends Model {}

Shipment.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_id: { type: DataTypes.UUID, allowNull: false },
    carrier: { type: DataTypes.STRING, allowNull: true },
    tracking_number: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.ENUM("pending", "in_transit", "delivered", "returned"), defaultValue: "pending" },
    shipped_at: { type: DataTypes.DATE, allowNull: true },
    delivered_at: { type: DataTypes.DATE, allowNull: true }
  },
  {
    sequelize,
    modelName: "Shipment",
    tableName: "shipments",
    timestamps: true,
    underscored: true
  }
);

export default Shipment;


