import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class PriceTier extends Model {}

PriceTier.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    product_variant_id: { type: DataTypes.UUID, allowNull: false },
    customer_id: { type: DataTypes.UUID, allowNull: true },
    min_qty: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    max_qty: { type: DataTypes.INTEGER, allowNull: true },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
  },
  {
    sequelize,
    modelName: "PriceTier",
    tableName: "price_tiers",
    timestamps: true,
    underscored: true
  }
);

export default PriceTier;


