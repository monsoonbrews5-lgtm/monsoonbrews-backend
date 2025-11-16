import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Inventory extends Model {}

Inventory.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    product_variant_id: { type: DataTypes.UUID, allowNull: false },
    location: { type: DataTypes.STRING, allowNull: false },
    quantity_available: { type: DataTypes.INTEGER, defaultValue: 0 },
    quantity_reserved: { type: DataTypes.INTEGER, defaultValue: 0 },
    reorder_threshold: { type: DataTypes.INTEGER, defaultValue: 0 }
  },
  {
    sequelize,
    modelName: "Inventory",
    tableName: "inventory",
    timestamps: true,
    underscored: true
  }
);

export default Inventory;


